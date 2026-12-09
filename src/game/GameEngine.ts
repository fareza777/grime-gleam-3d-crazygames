import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { FoleyEngine } from '../audio/FoleyEngine';
import { CleanablePart } from '../graphics/CleanablePart';
import { ParticleSystem } from '../graphics/ParticleSystem';
import { initTextureBaker } from '../graphics/ProceduralTextures';
import { BuiltRelic, buildRelic } from '../graphics/RelicBuilder';
import { SprayVFX } from '../graphics/SprayVFX';
import { WorkshopScene } from '../graphics/WorkshopScene';
import { cgBridge } from '../sdk/CrazyGamesBridge';
import { RELIC_DEFS, SaveManager, UPGRADE_DEFS } from './SaveManager';
import { RelicDef, ToolId, UpgradeId } from './types';

interface CameraPreset {
  elevation: number;
  distanceMult: number;
}

const CAMERA_PRESETS: CameraPreset[] = [
  { elevation: 0.38, distanceMult: 1.0 },
  { elevation: 0.94, distanceMult: 1.04 },
  { elevation: 0.14, distanceMult: 0.92 },
];

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private fxaaPass: ShaderPass;
  private finishPass: ShaderPass;
  private useBloom = true;

  private workshop: WorkshopScene;
  private sprayVFX: SprayVFX;
  private particles: ParticleSystem;
  private foley = new FoleyEngine();
  private save = new SaveManager();

  private currentRelicDef: RelicDef = RELIC_DEFS[0];
  private currentRelic: BuiltRelic | null = null;
  private relicParts: CleanablePart[] = [];
  private relicDropAnim = 0; // Weighted hydraulic entrance drop-in animation!
  private relicBaseY = 0;

  private activeTool: ToolId = 'water';
  private started = false;
  private paused = false;
  private contractComplete = false;
  private celebrating = false;

  // Rush mode state
  private rushMode = false;
  private rushTimeLeft = 0;
  private contractElapsed = 0;

  // Rewarded Surge boost state
  private surgeTimeLeft = 0;
  private doubleClaimed = false;
  private lastPayoutTotal = 0;

  // Camera & turntable state
  private turntableAngle = Math.PI * 0.72;
  private turntableTargetVel = 0;
  private autoSpin = false;
  private camPresetIdx = 0;
  private camDistanceScale = 1.0;
  private currentCamPos = new THREE.Vector3(0, 2.2, 4.2);
  private currentLookAt = new THREE.Vector3(0, 0.95, 0);
  private camShake = 0;

  // Input state
  private pointerNDC = new THREE.Vector2(0, 0);
  private pointerScreen = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
  private isSpraying = false;
  private isRotatingDrag = false;
  private lastDragX = 0;
  private activeTouches = new Map<number, { x: number; y: number }>();
  private lastTwoFingerX = 0;
  private isTouchInput = false;
  private keysDown = new Set<string>();
  private btnRotDir = 0;

  // Raycasting & Radar
  private raycaster = new THREE.Raycaster();
  private aimWorldPoint = new THREE.Vector3(0, 0.9, 0);
  private radarTimer = 0;
  private particleAccum = 0;
  private dripTimer = 0;
  private readonly dripPoint = new THREE.Vector3();
  private readonly dripTmp = new THREE.Vector3();
  private readonly dripDown = new THREE.Vector3(0, -1, 0);
  private landedDust = false;
  private cleanGlintAccum = 0;

  // Live Combo Streak & 10% Micro-Reward Milestones
  private comboCharge = 0;       // 0..100 continuous cleaning momentum
  private comboMultiplier = 1.0; // 1.0 -> 1.5 -> 2.0 -> 2.5 -> 3.0
  private lastMilestoneStep = 0; // 0..9 (every 10% restoration awards instant coins!)
  private inspectingMasterpiece = false;

  // Onboarding state
  private onboardStep: 0 | 1 | 2 | 3 = 0;
  private hasRotatedOnce = false;
  private rustHintShown = false;

  private clock = new THREE.Clock();
  private elapsed = 0;
  private hudSyncAccum = 0;

  // Cached DOM references
  private el = {
    reticle: document.getElementById('spray-reticle')!,
    floating: document.getElementById('floating-layer')!,
    titleScreen: document.getElementById('title-screen')!,
    hud: document.getElementById('hud')!,
    btnPlay: document.getElementById('btn-play')!,
    btnPlayLabel: document.getElementById('btn-play-label')!,
    coins: document.getElementById('hud-coins')!,
    coinPill: document.querySelector('.coin-pill') as HTMLElement,
    comboPill: document.getElementById('hud-combo-pill')!,
    tierBadge: document.getElementById('hud-tier-badge')!,
    relicName: document.getElementById('hud-relic-name')!,
    rushTimer: document.getElementById('hud-rush-timer')!,
    rushTime: document.getElementById('hud-rush-time')!,
    cleanLabel: document.getElementById('hud-clean-label')!,
    cleanPct: document.getElementById('hud-clean-pct')!,
    progressFill: document.getElementById('hud-progress-fill')!,
    partsDots: document.getElementById('hud-parts-dots')!,
    partsList: document.getElementById('parts-list')!,
    onboardingToast: document.getElementById('onboarding-toast')!,
    onboardingTitle: document.getElementById('onboarding-title')!,
    onboardingDesc: document.getElementById('onboarding-desc')!,
    btnTurboBoost: document.getElementById('btn-turbo-boost')!,
    surgeActivePill: document.getElementById('surge-active-pill')!,
    surgeTimeLeft: document.getElementById('surge-time-left')!,
    shopNotifDot: document.getElementById('shop-notif-dot')!,
    btnRadar: document.getElementById('btn-radar')!,
    btnAutoSpin: document.getElementById('btn-auto-spin')!,
    iconSoundOn: document.getElementById('icon-sound-on')!,
    iconSoundOff: document.getElementById('icon-sound-off')!,
    completeModal: document.getElementById('complete-modal')!,
    completeTitle: document.getElementById('complete-relic-title')!,
    completeStars: document.getElementById('complete-stars')!,
    completeFlavor: document.getElementById('complete-flavor')!,
    payoutBase: document.getElementById('payout-base')!,
    payoutBonus: document.getElementById('payout-bonus')!,
    payoutTotal: document.getElementById('payout-total')!,
    btnDoublePayout: document.getElementById('btn-double-payout')!,
    doublePayoutAmount: document.getElementById('double-payout-amount')!,
    btnNextRelic: document.getElementById('btn-next-relic')!,
    btnInspect360: document.getElementById('btn-inspect-360')!,
    inspectBar: document.getElementById('inspect-bar')!,
    btnExitInspect: document.getElementById('btn-exit-inspect')!,
    btnReplayRush: document.getElementById('btn-replay-rush')!,
    shopModal: document.getElementById('shop-modal')!,
    shopCoins: document.getElementById('shop-coins')!,
    shopGrid: document.getElementById('shop-grid')!,
    contractsModal: document.getElementById('contracts-modal')!,
    contractsGrid: document.getElementById('contracts-grid')!,
    settingsModal: document.getElementById('settings-modal')!,
    settingVolume: document.getElementById('setting-volume') as HTMLInputElement,
    settingTheme: document.getElementById('setting-theme') as HTMLSelectElement,
    settingQuality: document.getElementById('setting-quality') as HTMLSelectElement,
  };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;

    this.camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 60);
    this.camera.position.copy(this.currentCamPos);

    initTextureBaker(this.renderer);
    this.workshop = new WorkshopScene(this.renderer);
    this.sprayVFX = new SprayVFX();
    this.particles = new ParticleSystem();
    this.workshop.scene.add(this.sprayVFX.group);
    this.workshop.scene.add(this.particles.points);

    // 4x WebGL2 MSAA HalfFloat HDR render target -> eliminates ALL jaggy edges inside EffectComposer!
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    const msaaTarget = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(window.innerWidth * dpr)),
      Math.max(1, Math.floor(window.innerHeight * dpr)),
      {
        type: THREE.HalfFloatType,
        samples: 4,
      }
    );
    this.composer = new EffectComposer(this.renderer, msaaTarget);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(window.innerWidth, window.innerHeight);

    this.composer.addPass(new RenderPass(this.workshop.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.28, // crisp, refined specular bloom
      0.35, // tight studio halo
      1.20  // HDR threshold: gleaming brass glints, sparkles & radar glow pop cleanly
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Subtle filmic studio vignette & micro-contrast grade (sRGB space after OutputPass)
    this.finishPass = new ShaderPass({
      uniforms: {
        tDiffuse: { value: null },
        uVignette: { value: 0.24 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform float uVignette;
        varying vec2 vUv;
        void main() {
          vec4 tex = texture2D(tDiffuse, vUv);
          vec2 d = (vUv - 0.5) * vec2(1.18, 1.05);
          float vig = 1.0 - smoothstep(0.32, 0.92, dot(d, d)) * uVignette;
          // Gentle S-curve micro-contrast so brass & dark mud pop richly
          vec3 col = tex.rgb * vig;
          col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
          gl_FragColor = vec4(col, tex.a);
        }
      `,
    });
    this.composer.addPass(this.finishPass);

    // Synchronous GPU FXAA on top of 4x Hardware MSAA -> butter-smooth anti-aliased edges everywhere!
    this.fxaaPass = new ShaderPass(FXAAShader);
    this.fxaaPass.uniforms['resolution'].value.set(
      1 / Math.max(1, window.innerWidth * dpr),
      1 / Math.max(1, window.innerHeight * dpr)
    );
    this.composer.addPass(this.fxaaPass);

    cgBridge.bindAudioLifecycle(
      () => {
        this.foley.setAdMuted(true);
        this.isSpraying = false;
      },
      () => {
        this.foley.setAdMuted(false);
      }
    );
    cgBridge.bindPortalMuteHandler((muted) => {
      this.foley.setPortalMuted(muted);
    });

    this.applySavedSettings();
    this.loadRelic(this.save.state.currentRelicIndex, false);
    this.bindEvents();

    if (this.save.state.contractsCompleted > 0 || this.save.state.coins > 0) {
      this.el.btnPlayLabel.textContent = 'CONTINUE WORKSHOP';
    }

    this.clock.start();
    this.loop();
  }

  public showTitle(): void {
    this.el.titleScreen.classList.remove('hidden');
  }

  private applySavedSettings(): void {
    const s = this.save.state.settings;
    this.foley.setVolume(s.volume);
    this.foley.setUserMuted(s.muted);
    this.workshop.setTheme(s.theme);
    this.workshop.setQuality(s.quality, this.renderer);
    this.useBloom = s.quality === 'high';
    this.bloomPass.enabled = this.useBloom;
    const dpr = Math.min(window.devicePixelRatio || 1, this.useBloom ? 2 : 1.35);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.fxaaPass.uniforms['resolution'].value.set(
      1 / Math.max(1, window.innerWidth * dpr),
      1 / Math.max(1, window.innerHeight * dpr)
    );
    document.body.classList.toggle('theme-dusk', s.theme === 'dusk');

    this.el.settingVolume.value = String(Math.round(s.volume * 100));
    this.el.settingTheme.value = s.theme;
    this.el.settingQuality.value = s.quality;
    this.syncMuteIcons();
  }

  private syncMuteIcons(): void {
    const muted = this.save.state.settings.muted;
    this.el.iconSoundOn.classList.toggle('hidden', muted);
    this.el.iconSoundOff.classList.toggle('hidden', !muted);
  }

  private loadRelic(index: number, rush: boolean): void {
    const clampedIdx = Math.max(0, Math.min(RELIC_DEFS.length - 1, index));
    const def = RELIC_DEFS[clampedIdx];
    this.currentRelicDef = def;
    this.save.state.currentRelicIndex = clampedIdx;

    if (clampedIdx >= 1 && !this.save.state.unlockedTools.foam) {
      this.save.unlockTool('foam');
    }

    if (this.currentRelic) {
      this.workshop.turntableGroup.remove(this.currentRelic.group);
      for (const p of this.currentRelic.parts) {
        p.dispose();
      }
      this.currentRelic = null;
    }

    const built = buildRelic(def);
    this.currentRelic = built;
    this.relicParts = built.parts;
    this.relicBaseY = built.group.position.y;
    this.relicDropAnim = 1.0; // Smooth weighted hydraulic entrance drop!
    this.landedDust = false;
    this.workshop.turntableGroup.add(built.group);
    this.workshop.setRelicShadow(built.radius, 0.25);

    this.turntableAngle = Math.PI * 0.72;
    this.workshop.turntableGroup.rotation.y = this.turntableAngle;
    this.contractComplete = false;
    this.celebrating = false;
    this.contractElapsed = 0;
    this.rushMode = rush;
    this.rushTimeLeft = def.rushTimeSec;
    this.radarTimer = 0;
    this.rustHintShown = false;
    this.isSpraying = false;
    this.comboCharge = 0;
    this.comboMultiplier = 1.0;
    this.lastMilestoneStep = 0;
    this.inspectingMasterpiece = false;
    this.el.inspectBar.classList.add('hidden');
    this.el.comboPill.classList.add('hidden');

    if (!this.save.state.unlockedTools[this.activeTool]) {
      this.selectTool('water', false);
    }

    this.el.tierBadge.textContent = `TIER ${def.tier}`;
    this.el.relicName.textContent = rush ? `${def.name} (RUSH)` : def.name;
    this.el.cleanLabel.textContent = window.innerWidth <= 860 ? def.name.toUpperCase() : 'RESTORATION';
    this.el.rushTimer.classList.toggle('hidden', !rush);
    this.el.partsDots.innerHTML = this.relicParts
      .map((p) => `<span class="part-dot" data-part="${p.id}"></span>`)
      .join('');
    this.el.partsList.innerHTML = this.relicParts
      .map(
        (p) => `
      <div class="part-row" data-part-row="${p.id}">
        <div class="part-row-head">
          <span>${p.name}</span>
          <span class="part-row-pct">0%</span>
        </div>
        <div class="part-mini-bar">
          <div class="part-mini-fill" style="width: 0%"></div>
        </div>
      </div>`
      )
      .join('');

    this.updateBoostVisibility();
    this.syncToolDock();
    this.syncHudProgress(true);
    this.updateOnboardingBanner();
    this.save.save();
  }

  private startWorkshop(): void {
    if (this.started) return;
    this.foley.unlock();
    this.foley.playClick();
    this.started = true;
    this.el.titleScreen.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    if (!this.isTouchInput) {
      this.el.reticle.classList.remove('hidden');
    }
    cgBridge.gameplayStart();
    this.updateOnboardingBanner();
  }

  private selectTool(tool: ToolId, playSound = true): void {
    if (!this.save.state.unlockedTools[tool]) {
      this.openShop();
      return;
    }
    this.activeTool = tool;
    this.el.reticle.setAttribute('data-tool', tool);
    this.syncToolDock();
    if (playSound) this.foley.playClick();
  }

  private syncToolDock(): void {
    const buttons = document.querySelectorAll<HTMLButtonElement>('.tool-btn');
    buttons.forEach((btn) => {
      const id = btn.dataset.tool as ToolId;
      const unlocked = this.save.state.unlockedTools[id];
      btn.classList.toggle('active', id === this.activeTool);
      btn.classList.toggle('locked', !unlocked);
      const lockSpan = btn.querySelector('.tool-lock');
      if (lockSpan) lockSpan.classList.toggle('hidden', unlocked);
    });
  }

  private updateBoostVisibility(): void {
    const showSurgeOffer =
      this.started &&
      !this.contractComplete &&
      this.surgeTimeLeft <= 0 &&
      (this.currentRelicDef.rustIntensity > 0 || this.rushMode);
    this.el.btnTurboBoost.classList.toggle('hidden', !showSurgeOffer);
    this.el.surgeActivePill.classList.toggle('hidden', this.surgeTimeLeft <= 0);
  }

  private updateOnboardingBanner(): void {
    if (!this.started || this.contractComplete) {
      this.el.onboardingToast.classList.add('hidden');
      return;
    }

    const totalClean = this.getOverallCleanProgress();

    if (!this.save.state.onboardingDone && this.currentRelicDef.index === 0) {
      if (totalClean < 0.08) {
        this.onboardStep = 1;
        this.showToast(
          'HOLD & DRAG TO WASH',
          'Blast mud off the Harbor Brass Lantern to reveal gleaming brass underneath.'
        );
        return;
      }
      if (!this.hasRotatedOnce && totalClean < 0.72) {
        this.onboardStep = 2;
        this.showToast(
          'ROTATE THE TURNTABLE',
          'Right-drag, press A / D, or tap ◀ ▶ below to wash the back side.'
        );
        return;
      }
      if (totalClean >= 0.80 && totalClean < 0.99 && this.radarTimer <= 0) {
        this.onboardStep = 3;
        this.showToast(
          'PRESS Q FOR DIRT RADAR',
          'Highlight any hidden specks glowing in gold so you finish effortlessly!'
        );
        return;
      }
    }

    if (
      this.currentRelicDef.recommendedToolHint &&
      !this.rustHintShown &&
      totalClean < 0.16
    ) {
      this.showToast('WORKSHOP TIP', this.currentRelicDef.recommendedToolHint);
      return;
    }

    this.el.onboardingToast.classList.add('hidden');
  }

  private showToast(title: string, desc: string): void {
    this.el.onboardingTitle.textContent = title;
    this.el.onboardingDesc.textContent = desc;
    this.el.onboardingToast.classList.remove('hidden');
  }

  private getOverallCleanProgress(): number {
    if (this.relicParts.length === 0) return 0;
    let sum = 0;
    for (const p of this.relicParts) sum += p.cleanProgress;
    return sum / this.relicParts.length;
  }

  private getOverallPolishProgress(): number {
    if (this.relicParts.length === 0) return 0;
    let sum = 0;
    for (const p of this.relicParts) sum += p.polishProgress;
    return sum / this.relicParts.length;
  }

  private spawnFloatingText(worldPos: THREE.Vector3, text: string, isBonus = false): void {
    const projected = worldPos.clone().project(this.camera);
    const sx = (projected.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-projected.y * 0.5 + 0.5) * window.innerHeight;

    const div = document.createElement('div');
    div.className = isBonus ? 'float-pop bonus' : 'float-pop';
    div.textContent = text;
    div.style.left = `${Math.max(80, Math.min(window.innerWidth - 80, sx))}px`;
    div.style.top = `${Math.max(90, Math.min(window.innerHeight - 100, sy))}px`;
    this.el.floating.appendChild(div);
    setTimeout(() => div.remove(), 1280);
  }

  private triggerRadar(): void {
    this.radarTimer = 4.2;
    this.foley.playRadarPulse();
    this.el.btnRadar.classList.add('pulsing');
    if (this.onboardStep === 3) {
      this.save.state.onboardingDone = true;
      this.save.save();
    }
    this.updateOnboardingBanner();
  }

  private awardCoins(amount: number): void {
    if (amount <= 0) return;
    this.save.state.coins += amount;
    this.save.state.totalEarned += amount;
    this.el.coins.textContent = String(this.save.state.coins);
    this.el.coinPill.classList.remove('coin-bump');
    void this.el.coinPill.offsetWidth;
    this.el.coinPill.classList.add('coin-bump');
  }

  private onPartJustCleaned(part: CleanablePart, hitPoint: THREE.Vector3): void {
    const partBonus = Math.round(
      this.currentRelicDef.basePayout * 0.14 * this.save.getPayoutMultiplier() * (1 + (this.comboMultiplier - 1) * 0.35)
    );
    this.awardCoins(partBonus);
    this.save.save();

    this.camShake = 0.045;
    this.foley.playPartCleanPop();
    const box = new THREE.Box3().setFromObject(part.mesh);
    const center = new THREE.Vector3();
    box.getCenter(center);
    this.particles.spawnCelebrationRing(center, 0.58, 34);
    this.spawnFloatingText(hitPoint, `✨ ${part.name} Clean! +$${partBonus}`);
    this.syncHudProgress(true);
  }

  private onRelicCompleted(): void {
    if (this.contractComplete) return;
    this.contractComplete = true;
    this.celebrating = true;
    this.isSpraying = false;
    this.doubleClaimed = false;
    this.save.state.onboardingDone = true;

    this.camShake = 0.07;
    this.foley.updateSpray(false, this.activeTool, false, null, false);
    this.foley.playContractComplete();
    cgBridge.gameplayStop();
    cgBridge.happytime();

    if (this.currentRelic) {
      this.particles.spawnCelebrationRing(
        new THREE.Vector3(0, this.currentRelic.centerY, 0),
        this.currentRelic.radius * 1.2,
        90
      );
    }

    const rushBonusSuccess = this.rushMode && this.rushTimeLeft > 0;
    const polishRatio = this.getOverallPolishProgress();
    const speedRatio = Math.max(0, 1 - this.contractElapsed / (this.currentRelicDef.rushTimeSec * 1.45));
    const stars = this.contractElapsed <= this.currentRelicDef.rushTimeSec * 1.15 || polishRatio > 0.35 ? 3 : 2;

    const basePay = Math.round(this.currentRelicDef.basePayout * this.save.getPayoutMultiplier());
    const extraBonus = Math.round(
      basePay * (speedRatio * 0.25 + polishRatio * 0.35 + (rushBonusSuccess ? 0.85 : 0))
    );
    const totalPay = basePay + extraBonus;
    this.lastPayoutTotal = totalPay;

    this.save.state.coins += totalPay;
    this.save.state.totalEarned += totalPay;
    this.save.state.contractsCompleted += 1;

    const prevRec = this.save.state.records[this.currentRelicDef.id];
    this.save.state.records[this.currentRelicDef.id] = {
      completed: true,
      stars: Math.max(prevRec?.stars ?? 0, stars),
      bestTimeSec: prevRec ? Math.min(prevRec.bestTimeSec, this.contractElapsed) : this.contractElapsed,
      rushCleared: Boolean(prevRec?.rushCleared || rushBonusSuccess),
    };
    this.save.save();

    this.el.onboardingToast.classList.add('hidden');
    this.updateBoostVisibility();

    setTimeout(() => {
      if (!this.contractComplete) return;
      this.el.completeTitle.textContent = this.currentRelicDef.name;
      this.el.completeStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      this.el.completeFlavor.textContent = rushBonusSuccess
        ? 'Rush Order delivered ahead of schedule! Collectors paid top dollar.'
        : this.currentRelicDef.flavor;
      this.el.payoutBase.textContent = `+$${basePay}`;
      this.el.payoutBonus.textContent = `+$${extraBonus}`;
      this.el.payoutTotal.textContent = `+$${totalPay}`;
      this.el.doublePayoutAmount.textContent = `+$${totalPay}`;
      this.el.btnDoublePayout.classList.remove('hidden');

      const hasNext = this.currentRelicDef.index < RELIC_DEFS.length - 1;
      this.el.btnNextRelic.textContent = hasNext
        ? `NEXT: ${RELIC_DEFS[this.currentRelicDef.index + 1].name.toUpperCase()} →`
        : 'OPEN RELIC CONTRACTS →';
      this.el.btnReplayRush.classList.toggle('hidden', this.rushMode);

      this.el.completeModal.classList.remove('hidden');
      this.syncHudProgress(true);
    }, 1050);
  }

  private syncHudProgress(force = false): void {
    const pct = this.getOverallCleanProgress() * 100;
    this.el.cleanPct.textContent = `${pct.toFixed(1)}%`;
    this.el.progressFill.style.width = `${Math.min(100, pct)}%`;
    this.el.coins.textContent = String(this.save.state.coins);
    this.el.shopNotifDot.classList.toggle('hidden', !this.save.canAffordAnyUpgrade());

    for (const p of this.relicParts) {
      const dot = this.el.partsDots.querySelector(`[data-part="${p.id}"]`);
      if (dot) dot.classList.toggle('done', p.cleaned);

      const row = this.el.partsList.querySelector(`[data-part-row="${p.id}"]`);
      if (row) {
        row.classList.toggle('done', p.cleaned);
        const pctEl = row.querySelector('.part-row-pct');
        const fillEl = row.querySelector<HTMLElement>('.part-mini-fill');
        const pVal = Math.round(p.cleanProgress * 100);
        if (pctEl) pctEl.textContent = p.cleaned ? '✓' : `${pVal}%`;
        if (fillEl) fillEl.style.width = `${pVal}%`;
      }
    }

    if (force) {
      this.el.shopCoins.textContent = String(this.save.state.coins);
    }
  }

  private openShop(): void {
    this.foley.playClick();
    this.paused = true;
    this.isSpraying = false;
    cgBridge.gameplayStop();
    this.renderShop();
    this.el.shopModal.classList.remove('hidden');
  }

  private renderShop(): void {
    this.el.shopCoins.textContent = String(this.save.state.coins);
    this.el.shopGrid.innerHTML = UPGRADE_DEFS.map((def) => {
      const lvl = this.save.state.upgrades[def.id] ?? 0;
      const maxed = lvl >= def.maxLevel;
      const cost = this.save.getUpgradeCost(def.id);
      const canBuy = !maxed && this.save.state.coins >= cost;
      const lvlLabel = def.maxLevel === 1 ? (maxed ? 'UNLOCKED' : 'TOOL UNLOCK') : `LVL ${lvl} / ${def.maxLevel}`;
      return `
        <div class="shop-item">
          <div>
            <div class="shop-item-head">
              <div class="shop-item-icon">${def.icon}</div>
              <div>
                <div class="shop-item-title">${def.name}</div>
                <div class="shop-item-lvl">${lvlLabel}</div>
              </div>
            </div>
            <p class="shop-item-desc" style="margin-top:8px">${def.description}</p>
          </div>
          <button class="shop-buy-btn ${maxed ? 'maxed' : ''}" data-buy="${def.id}" ${canBuy ? '' : 'disabled'}>
            ${maxed ? '✓ MAXED OUT' : `UPGRADE • $${cost}`}
          </button>
        </div>`;
    }).join('');

    this.el.shopGrid.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.buy as UpgradeId;
        if (this.save.buyUpgrade(id)) {
          this.foley.playPartCleanPop();
          this.renderShop();
          this.syncToolDock();
          this.syncHudProgress(true);
        }
      });
    });
  }

  private openContracts(): void {
    this.foley.playClick();
    this.paused = true;
    this.isSpraying = false;
    cgBridge.gameplayStop();
    this.renderContracts();
    this.el.contractsModal.classList.remove('hidden');
  }

  private renderContracts(): void {
    this.el.contractsGrid.innerHTML = RELIC_DEFS.map((def) => {
      const unlocked = this.save.isRelicUnlocked(def.index);
      const rec = this.save.state.records[def.id];
      const isCurrent = def.index === this.currentRelicDef.index;
      const stars = rec ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : unlocked ? 'NEW' : 'LOCKED';
      return `
        <div class="contract-card ${isCurrent ? 'active-relic' : ''} ${unlocked ? '' : 'locked'}">
          <div>
            <div class="contract-top">
              <span>${def.tierLabel}</span>
              <span>${stars}</span>
            </div>
            <div class="contract-name">${def.name}</div>
            <div class="contract-sub">${def.subtitle} • Base $${def.basePayout}</div>
          </div>
          <div class="contract-actions">
            ${
              unlocked
                ? `<button class="btn-primary" data-play-relic="${def.index}" data-rush="0">
                    ${isCurrent ? 'RESTORE' : rec?.completed ? 'REPLAY' : 'START'}
                  </button>
                  ${
                    rec?.completed
                      ? `<button class="btn-secondary" data-play-relic="${def.index}" data-rush="1">⚡ RUSH 2x</button>`
                      : ''
                  }`
                : `<button class="btn-secondary" disabled>Complete Previous</button>`
            }
          </div>
        </div>`;
    }).join('');

    this.el.contractsGrid.querySelectorAll<HTMLButtonElement>('[data-play-relic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playRelic);
        const rush = btn.dataset.rush === '1';
        this.closeModals();
        this.loadRelic(idx, rush);
      });
    });
  }

  private openSettings(): void {
    this.foley.playClick();
    this.paused = true;
    this.isSpraying = false;
    cgBridge.gameplayStop();
    this.el.settingsModal.classList.remove('hidden');
  }

  private closeModals(): void {
    this.el.shopModal.classList.add('hidden');
    this.el.contractsModal.classList.add('hidden');
    this.el.settingsModal.classList.add('hidden');
    this.el.completeModal.classList.add('hidden');
    this.paused = false;
    if (this.started && !this.contractComplete) {
      cgBridge.gameplayStart();
    }
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      const dpr = Math.min(window.devicePixelRatio || 1, this.useBloom ? 2 : 1.35);
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(window.innerWidth, window.innerHeight);
      this.bloomPass.setSize(window.innerWidth, window.innerHeight);
      this.fxaaPass.uniforms['resolution'].value.set(
        1 / Math.max(1, window.innerWidth * dpr),
        1 / Math.max(1, window.innerHeight * dpr)
      );
      this.el.cleanLabel.textContent =
        window.innerWidth <= 860 ? this.currentRelicDef.name.toUpperCase() : 'RESTORATION';
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.started || this.paused) return;
      if (e.pointerType === 'touch') {
        this.isTouchInput = true;
        this.el.reticle.classList.add('hidden');
        this.activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      } else {
        this.isTouchInput = false;
        this.el.reticle.classList.remove('hidden');
      }

      if (this.contractComplete) {
        if (this.inspectingMasterpiece) {
          this.isRotatingDrag = true;
          this.lastDragX = e.clientX;
        }
        return;
      }
      this.foley.unlock();

      // 2-finger touch gesture rotates the turntable smoothly on mobile/tablet!
      if (e.pointerType === 'touch' && this.activeTouches.size >= 2) {
        this.isSpraying = false;
        this.isRotatingDrag = true;
        let sumX = 0;
        for (const t of this.activeTouches.values()) sumX += t.x;
        this.lastTwoFingerX = sumX / this.activeTouches.size;
        return;
      }

      this.updatePointerCoords(e.clientX, e.clientY);

      if (e.button === 2 || e.button === 1) {
        this.isRotatingDrag = true;
        this.lastDragX = e.clientX;
      } else {
        this.isSpraying = true;
        this.el.reticle.classList.add('spraying');
        try {
          this.canvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore synthetic pointer events
        }
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' && this.activeTouches.has(e.pointerId)) {
        this.activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activeTouches.size >= 2) {
          let sumX = 0;
          for (const t of this.activeTouches.values()) sumX += t.x;
          const avgX = sumX / this.activeTouches.size;
          const dx = avgX - this.lastTwoFingerX;
          this.lastTwoFingerX = avgX;
          this.turntableAngle += dx * 0.014;
          this.turntableTargetVel = Math.max(-5.5, Math.min(5.5, dx * 0.28));
          this.hasRotatedOnce = true;
          return;
        }
      }

      this.updatePointerCoords(e.clientX, e.clientY);
      if (this.isRotatingDrag && this.activeTouches.size < 2) {
        const dx = e.clientX - this.lastDragX;
        this.lastDragX = e.clientX;
        this.turntableAngle += dx * 0.011;
        this.turntableTargetVel = Math.max(-5.5, Math.min(5.5, dx * 0.24));
        this.hasRotatedOnce = true;
      }
    });

    const endPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        this.activeTouches.delete(e.pointerId);
        if (this.activeTouches.size === 0) {
          this.isSpraying = false;
          this.isRotatingDrag = false;
          this.el.reticle.classList.remove('spraying');
        }
        return;
      }
      if (e.button === 2 || e.button === 1 || this.inspectingMasterpiece) {
        this.isRotatingDrag = false;
      } else {
        this.isSpraying = false;
        this.el.reticle.classList.remove('spraying');
      }
    };
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);

    window.addEventListener('blur', () => {
      this.isSpraying = false;
      this.isRotatingDrag = false;
      this.activeTouches.clear();
      this.keysDown.clear();
      this.foley.updateSpray(false, this.activeTool, false, null, false);
    });

    document.addEventListener('visibilitychange', () => {
      const hidden = document.hidden;
      this.foley.setHiddenMuted(hidden);
      if (hidden) {
        this.isSpraying = false;
        this.isRotatingDrag = false;
        this.activeTouches.clear();
        this.keysDown.clear();
        this.foley.updateSpray(false, this.activeTool, false, null, false);
        this.save.save();
      }
    });

    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.started || this.paused) return;
        e.preventDefault();
        this.camDistanceScale = Math.max(0.72, Math.min(1.38, this.camDistanceScale + e.deltaY * 0.0007));
      },
      { passive: false }
    );

    window.addEventListener('keydown', (e) => {
      // Prevent CrazyGames host page scrolling when pressing Space or Arrow keys
      if (
        e.code === 'Space' ||
        e.code === 'ArrowUp' ||
        e.code === 'ArrowDown' ||
        e.code === 'ArrowLeft' ||
        e.code === 'ArrowRight'
      ) {
        e.preventDefault();
      }
      if (e.repeat && ['1', '2', '3', '4', 'q', 'Q', 'r', 'R', 'v', 'V', 'm', 'M'].includes(e.key)) {
        return;
      }
      this.keysDown.add(e.code);

      if (!this.started) {
        if (e.code === 'Space' || e.code === 'Enter') this.startWorkshop();
        return;
      }

      if (e.code === 'Escape') {
        if (this.paused) this.closeModals();
        else this.openSettings();
        return;
      }

      if (this.paused) return;

      if (e.key === '1') this.selectTool('water');
      else if (e.key === '2') this.selectTool('foam');
      else if (e.key === '3') this.selectTool('turbo');
      else if (e.key === '4') this.selectTool('polish');
      else if (e.key === 'q' || e.key === 'Q') this.triggerRadar();
      else if (e.key === 'r' || e.key === 'R') this.toggleAutoSpin();
      else if (e.key === 'v' || e.key === 'V') this.cycleCameraAngle();
      else if (e.key === 'm' || e.key === 'M') this.toggleMute();
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });

    // 1-Click Instant Play: clicking START WORKSHOP OR anywhere on the title overlay starts immediately!
    this.el.btnPlay.addEventListener('click', (e) => {
      e.stopPropagation();
      this.startWorkshop();
    });
    this.el.titleScreen.addEventListener('click', () => {
      this.startWorkshop();
    });
    this.el.onboardingToast.addEventListener('click', () => {
      this.el.onboardingToast.classList.add('hidden');
    });

    document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectTool(btn.dataset.tool as ToolId);
      });
    });

    this.el.btnRadar.addEventListener('click', () => this.triggerRadar());
    this.el.btnAutoSpin.addEventListener('click', () => this.toggleAutoSpin());
    document.getElementById('btn-cam-angle')!.addEventListener('click', () => this.cycleCameraAngle());

    const bindHoldRot = (id: string, dir: number) => {
      const btn = document.getElementById(id)!;
      const start = (e: Event) => {
        e.preventDefault();
        this.btnRotDir = dir;
        this.hasRotatedOnce = true;
      };
      const stop = () => {
        if (this.btnRotDir === dir) this.btnRotDir = 0;
      };
      btn.addEventListener('pointerdown', start);
      window.addEventListener('pointerup', stop);
      btn.addEventListener('pointerleave', stop);
    };
    bindHoldRot('btn-rot-left', -1);
    bindHoldRot('btn-rot-right', 1);

    document.getElementById('btn-shop')!.addEventListener('click', () => this.openShop());
    document.getElementById('btn-close-shop')!.addEventListener('click', () => this.closeModals());
    document.getElementById('btn-contracts')!.addEventListener('click', () => this.openContracts());
    document.getElementById('btn-close-contracts')!.addEventListener('click', () => this.closeModals());
    document.getElementById('btn-settings')!.addEventListener('click', () => this.openSettings());
    document.getElementById('btn-close-settings')!.addEventListener('click', () => this.closeModals());
    document.getElementById('btn-resume-settings')!.addEventListener('click', () => this.closeModals());
    document.getElementById('btn-mute')!.addEventListener('click', () => this.toggleMute());

    this.el.btnTurboBoost.addEventListener('click', async () => {
      this.foley.playClick();
      const ok = await cgBridge.requestRewardedAd();
      if (ok) {
        this.surgeTimeLeft = 45;
        this.updateBoostVisibility();
        this.spawnFloatingText(new THREE.Vector3(0, 1.4, 0), '⚡ 2x SUPER PRESSURE ACTIVE!', true);
      }
    });

    this.el.btnDoublePayout.addEventListener('click', async () => {
      if (this.doubleClaimed) return;
      this.foley.playClick();
      const ok = await cgBridge.requestRewardedAd();
      if (ok) {
        this.doubleClaimed = true;
        this.save.state.coins += this.lastPayoutTotal;
        this.save.state.totalEarned += this.lastPayoutTotal;
        this.save.save();
        this.el.btnDoublePayout.classList.add('hidden');
        this.el.payoutTotal.textContent = `+$${this.lastPayoutTotal * 2} (2x!)`;
        this.syncHudProgress(true);
        this.foley.playPartCleanPop();
      }
    });

    this.el.btnNextRelic.addEventListener('click', async () => {
      this.foley.playClick();
      this.el.completeModal.classList.add('hidden');
      if (this.save.state.contractsCompleted >= 2) {
        await cgBridge.requestMidgameAd();
      }
      if (this.currentRelicDef.index < RELIC_DEFS.length - 1) {
        this.loadRelic(this.currentRelicDef.index + 1, false);
        cgBridge.gameplayStart();
      } else {
        this.openContracts();
      }
    });

    this.el.btnInspect360.addEventListener('click', () => {
      this.foley.playClick();
      this.inspectingMasterpiece = true;
      this.el.completeModal.classList.add('hidden');
      this.el.inspectBar.classList.remove('hidden');
    });

    this.el.btnExitInspect.addEventListener('click', () => {
      this.foley.playClick();
      this.inspectingMasterpiece = false;
      this.el.inspectBar.classList.add('hidden');
      this.el.completeModal.classList.remove('hidden');
    });

    this.el.btnReplayRush.addEventListener('click', () => {
      this.foley.playClick();
      this.el.completeModal.classList.add('hidden');
      this.loadRelic(this.currentRelicDef.index, true);
      cgBridge.gameplayStart();
    });

    this.el.settingVolume.addEventListener('input', () => {
      const val = Number(this.el.settingVolume.value) / 100;
      this.save.state.settings.volume = val;
      this.foley.setVolume(val);
      this.save.save();
    });

    this.el.settingTheme.addEventListener('change', () => {
      const theme = this.el.settingTheme.value as 'light' | 'dusk';
      this.save.state.settings.theme = theme;
      this.workshop.setTheme(theme);
      document.body.classList.toggle('theme-dusk', theme === 'dusk');
      this.save.save();
    });

    this.el.settingQuality.addEventListener('change', () => {
      const q = this.el.settingQuality.value as 'high' | 'balanced';
      this.save.state.settings.quality = q;
      this.workshop.setQuality(q, this.renderer);
      this.useBloom = q === 'high';
      this.bloomPass.enabled = this.useBloom;
      const dpr = Math.min(window.devicePixelRatio || 1, this.useBloom ? 2 : 1.35);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(window.innerWidth, window.innerHeight);
      this.fxaaPass.uniforms['resolution'].value.set(
        1 / Math.max(1, window.innerWidth * dpr),
        1 / Math.max(1, window.innerHeight * dpr)
      );
      this.save.save();
    });

    document.getElementById('btn-reset-save')!.addEventListener('click', () => {
      if (window.confirm('Reset all workshop funds, upgrades, and relic records?')) {
        this.save.reset();
        this.applySavedSettings();
        this.closeModals();
        this.loadRelic(0, false);
      }
    });
  }

  private toggleMute(): void {
    this.save.state.settings.muted = !this.save.state.settings.muted;
    this.foley.setUserMuted(this.save.state.settings.muted);
    this.syncMuteIcons();
    this.save.save();
  }

  private toggleAutoSpin(): void {
    this.autoSpin = !this.autoSpin;
    this.el.btnAutoSpin.classList.toggle('active', this.autoSpin);
    this.hasRotatedOnce = true;
    this.foley.playClick();
  }

  private cycleCameraAngle(): void {
    this.camPresetIdx = (this.camPresetIdx + 1) % CAMERA_PRESETS.length;
    this.foley.playClick();
  }

  private updatePointerCoords(clientX: number, clientY: number): void {
    this.pointerScreen.x = clientX;
    this.pointerScreen.y = clientY;
    this.pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
    this.pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
    this.el.reticle.style.left = `${clientX}px`;
    this.el.reticle.style.top = `${clientY}px`;
  }

  private loop = (): void => {
    requestAnimationFrame(this.loop);

    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;

    this.workshop.updateEnvironment(dt, this.elapsed);

    // Weighted hydraulic entrance spring animation when new relic drops onto turntable!
    if (this.currentRelic && this.relicDropAnim > 0) {
      this.relicDropAnim = Math.max(0, this.relicDropAnim - dt * 2.1);
      const t = 1 - this.relicDropAnim;
      // Elastic ease-out bounce
      const dropY = Math.pow(1 - t, 3) * 0.95;
      if (!this.landedDust && t > 0.55) {
        // Touchdown: dusty puff ring around the base + weighted thud foley & micro-shake
        this.landedDust = true;
        this.particles.spawnDustRing(new THREE.Vector3(0, 0, 0), this.currentRelic.radius * 0.7);
        this.foley.playLandingThud();
        this.camShake = Math.max(this.camShake, 0.035);
      }
      const squash = Math.sin(t * Math.PI * 2.5) * Math.pow(1 - t, 2) * 0.06;
      this.currentRelic.group.position.y = this.relicBaseY + dropY;
      this.currentRelic.group.scale.set(1 + squash, 1 - squash * 1.4, 1 + squash);
      this.workshop.setRelicShadow(this.currentRelic.radius * (1 + dropY * 0.25), 0.22 + (1 - dropY) * 0.56);
    } else if (this.currentRelic && this.currentRelic.group.scale.y !== 1) {
      this.currentRelic.group.position.y = this.relicBaseY;
      this.currentRelic.group.scale.set(1, 1, 1);
      this.workshop.setRelicShadow(this.currentRelic.radius, 0.78);
    }

    // Turntable rotation
    let rotInput = this.btnRotDir;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) rotInput -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) rotInput += 1;
    if (rotInput !== 0) this.hasRotatedOnce = true;

    const targetVel = !this.started
      ? 0.28
      : this.celebrating
      ? 0.85
      : rotInput !== 0
      ? rotInput * 2.15
      : this.autoSpin
      ? 0.55
      : 0;

    this.turntableTargetVel += (targetVel - this.turntableTargetVel) * Math.min(1, dt * 10);
    this.turntableAngle += this.turntableTargetVel * dt;
    this.workshop.turntableGroup.rotation.y = this.turntableAngle;

    // Smooth framed camera + subtle spray focus zoom, micro-parallax & celebration/clean shake!
    if (this.camShake > 0) this.camShake = Math.max(0, this.camShake - dt * 0.22);
    const preset = CAMERA_PRESETS[this.camPresetIdx];
    const relicRadius = this.currentRelic?.radius ?? 1.1;
    const centerY = this.currentRelic?.centerY ?? 0.9;
    const sprayZoom = this.isSpraying && this.started && !this.paused ? 0.965 : 1.0;
    const aspect = this.camera.aspect;
    const portraitPullback = aspect < 0.88 ? Math.min(1.56, 0.96 / Math.max(0.45, aspect)) : 1.0;
    const compactHeightPullback = window.innerHeight <= 520 && aspect >= 1.1 ? 1.08 : 1.0;
    const dist =
      (relicRadius * 2.48 + 1.10) *
      preset.distanceMult *
      this.camDistanceScale *
      sprayZoom *
      portraitPullback *
      compactHeightPullback;
    const parallaxX = this.started && !this.isTouchInput ? this.pointerNDC.x * 0.14 : 0;
    const shakeX = (Math.random() - 0.5) * this.camShake;
    const shakeY = (Math.random() - 0.5) * this.camShake;

    const desiredCam = new THREE.Vector3(
      parallaxX + shakeX,
      centerY + Math.sin(preset.elevation) * dist + shakeY,
      Math.cos(preset.elevation) * dist
    );
    const lookOffsetY = aspect < 0.88 ? -0.02 : -0.04;
    const desiredLook = new THREE.Vector3(0, centerY + lookOffsetY, 0);
    this.currentCamPos.lerp(desiredCam, Math.min(1, dt * 6));
    this.currentLookAt.lerp(desiredLook, Math.min(1, dt * 6));
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);

    // Active timers
    if (this.started && !this.paused && !this.contractComplete) {
      this.contractElapsed += dt;
      if (this.rushMode && this.rushTimeLeft > 0) {
        this.rushTimeLeft = Math.max(0, this.rushTimeLeft - dt);
        const mins = Math.floor(this.rushTimeLeft / 60);
        const secs = Math.floor(this.rushTimeLeft % 60);
        this.el.rushTime.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
      if (this.surgeTimeLeft > 0) {
        this.surgeTimeLeft = Math.max(0, this.surgeTimeLeft - dt);
        this.el.surgeTimeLeft.textContent = `${Math.ceil(this.surgeTimeLeft)}s`;
        if (this.surgeTimeLeft <= 0) this.updateBoostVisibility();
      }
    }

    // Radar pulse (manual OR gentle automatic assist when >= 91% clean)
    if (this.radarTimer > 0) {
      this.radarTimer = Math.max(0, this.radarTimer - dt);
      if (this.radarTimer <= 0) this.el.btnRadar.classList.remove('pulsing');
    }
    const overallClean = this.getOverallCleanProgress();
    const autoAssistRadar = this.started && !this.contractComplete && overallClean >= 0.80 ? 0.58 : 0;
    const radarPulse = Math.max(Math.min(1, this.radarTimer * 0.85), autoAssistRadar);

    // Raycast & Spray Application
    let hittingSurface = false;
    let hitSurfaceType = null;
    let hitNormalWorld: THREE.Vector3 | null = null;

    if (this.started && !this.paused && !this.contractComplete) {
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const meshes = this.relicParts.map((p) => p.mesh);
      const hits = this.raycaster.intersectObjects(meshes, false);

      if (hits.length > 0 && hits[0].uv) {
        const hit = hits[0];
        this.aimWorldPoint.copy(hit.point);
        hitNormalWorld = hit.face
          ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize()
          : new THREE.Vector3(0, 1, 0);
        const part = hit.object.userData.cleanablePart as CleanablePart | undefined;

        if (this.isSpraying && part) {
          hittingSurface = true;
          if (this.activeTool !== 'polish') {
            this.dripTimer = 2.4;
            this.dripPoint.copy(hit.point);
          }
          hitSurfaceType = part.surfaceType;

          const res = part.applyTool(
            hit.uv!,
            this.activeTool,
            dt,
            this.save.getNozzleRadiusMultiplier(),
            this.save.getPumpPowerMultiplier(),
            this.save.getFoamPowerMultiplier(),
            this.surgeTimeLeft > 0
          );

          // Realistic high-pressure splash-through: cleans tight crevices/bars just behind the primary hit!
          if (hits.length > 1 && hits[1].uv && hits[1].distance - hit.distance < 0.55) {
            const backPart = hits[1].object.userData.cleanablePart as CleanablePart | undefined;
            if (backPart && !backPart.cleaned) {
              const backRes = backPart.applyTool(
                hits[1].uv,
                this.activeTool,
                dt * 0.55,
                this.save.getNozzleRadiusMultiplier(),
                this.save.getPumpPowerMultiplier(),
                this.save.getFoamPowerMultiplier(),
                this.surgeTimeLeft > 0
              );
              if (backRes.justCleaned) {
                this.onPartJustCleaned(backPart, hits[1].point);
              }
            }
          }

          // Rich multi-type splash, mist, mud/rust chunks & sparkle particles!
          this.particleAccum += dt * (this.activeTool === 'turbo' ? 120 : 88);
          const spawnCount = Math.floor(this.particleAccum);
          if (spawnCount > 0) {
            this.particleAccum -= spawnCount;

            if (this.activeTool === 'foam') {
              this.particles.spawnBurst(hit.point, hitNormalWorld, 'foam', Math.min(4, spawnCount));
            } else if (this.activeTool === 'polish') {
              if (res.polishedAmt > 0.002) {
                this.particles.spawnBurst(hit.point, hitNormalWorld, 'sparkle', 1);
              }
            } else {
              this.particles.spawnBurst(hit.point, hitNormalWorld, 'water', Math.min(4, spawnCount));
              if (Math.random() < 0.55) {
                this.particles.spawnBurst(hit.point, hitNormalWorld, 'mist', 1);
              }
              if (res.dirtRemoved > 0.025) {
                // Charge live cleaning combo streak!
                this.comboCharge = Math.min(100, this.comboCharge + res.dirtRemoved * 1.8);
                this.particles.spawnBurst(
                  hit.point,
                  hitNormalWorld,
                  res.rustHit || this.activeTool === 'turbo' ? 'rust' : 'mud',
                  2
                );
                // Subtle rare specular glint while washing (save big sparkle showers for 100% part clean!)
                this.cleanGlintAccum += res.dirtRemoved;
                if (this.cleanGlintAccum > 18.0) {
                  this.cleanGlintAccum = 0;
                  this.particles.spawnBurst(hit.point, hitNormalWorld, 'sparkle', 1);
                }
              }
            }
          }

          if (res.rustHit && !this.rustHintShown && this.save.state.unlockedTools.foam) {
            this.rustHintShown = true;
            this.showToast(
              'STUBBORN RUST DETECTED!',
              'Switch to Active Foam (2) to dissolve tough crust, then rinse with Water!'
            );
          }

          if (res.justCleaned) {
            this.onPartJustCleaned(part, hit.point);
          }
        }
      } else {
        this.raycaster.ray.at(dist * 0.85, this.aimWorldPoint);
      }
    } else {
      this.aimWorldPoint.set(0, centerY, 0);
    }

    const activelySpraying = this.started && !this.paused && !this.contractComplete && this.isSpraying;

    // Water keeps dripping off the freshly washed spot for a moment after release
    if (!activelySpraying && this.dripTimer > 0) {
      this.dripTimer -= dt;
      if (Math.random() < dt * 8 * Math.min(1, this.dripTimer)) {
        this.dripTmp.set(
          this.dripPoint.x + (Math.random() - 0.5) * 0.3,
          this.dripPoint.y - 0.04 - Math.random() * 0.12,
          this.dripPoint.z + (Math.random() - 0.5) * 0.3
        );
        this.particles.spawnBurst(this.dripTmp, this.dripDown, 'drip', 1);
        if (Math.random() < 0.35) this.foley.playWaterDrip();
      }
    }

    // Decay combo smoothly when not washing & award instant micro-coins at every 10% milestone!
    if (this.started && !this.paused && !this.contractComplete) {
      this.comboCharge = Math.max(0, this.comboCharge - dt * (activelySpraying ? 5.5 : 14.0));
      const newMult =
        this.comboCharge >= 85 ? 3.0 :
        this.comboCharge >= 60 ? 2.5 :
        this.comboCharge >= 36 ? 2.0 :
        this.comboCharge >= 16 ? 1.5 : 1.0;
      if (newMult !== this.comboMultiplier) {
        this.comboMultiplier = newMult;
        if (newMult > 1.0) {
          this.el.comboPill.textContent = `COMBO x${newMult.toFixed(1)}`;
          this.el.comboPill.classList.remove('hidden');
        } else {
          this.el.comboPill.classList.add('hidden');
        }
      }

      const milestoneStep = Math.floor(overallClean * 10);
      if (milestoneStep > this.lastMilestoneStep && milestoneStep < 10) {
        this.lastMilestoneStep = milestoneStep;
        const tip = Math.max(
          4,
          Math.round(this.currentRelicDef.basePayout * 0.045 * this.comboMultiplier * this.save.getPayoutMultiplier())
        );
        this.awardCoins(tip);
        this.foley.playCoinTick();
        this.spawnFloatingText(
          this.aimWorldPoint,
          this.comboMultiplier > 1 ? `+$${tip} (${this.comboMultiplier.toFixed(1)}x!)` : `+$${tip}`,
          true
        );
      }
    }

    this.foley.updateSpray(
      activelySpraying,
      this.activeTool,
      hittingSurface,
      hitSurfaceType,
      this.surgeTimeLeft > 0
    );

    let allCleaned = this.relicParts.length > 0;
    for (const part of this.relicParts) {
      part.update(dt, this.elapsed, radarPulse);
      if (!part.cleaned) allCleaned = false;
    }

    if (allCleaned && this.started && !this.contractComplete) {
      this.onRelicCompleted();
    }

    // Update sculpted 3D nozzle lance & animated GLSL spray jet VFX!
    this.workshop.nozzleGroup.visible = this.started && !this.celebrating;
    const tipWorld = this.workshop.updateNozzle(
      this.camera,
      this.aimWorldPoint,
      activelySpraying,
      this.activeTool,
      dt,
      this.elapsed,
      this.surgeTimeLeft > 0
    );

    this.sprayVFX.update(
      activelySpraying,
      tipWorld,
      this.aimWorldPoint,
      hittingSurface ? hitNormalWorld : null,
      this.activeTool,
      this.elapsed,
      this.save.getNozzleRadiusMultiplier(),
      this.surgeTimeLeft > 0
    );

    this.particles.update(dt);

    this.hudSyncAccum += dt;
    if (this.hudSyncAccum >= 0.065) {
      this.hudSyncAccum = 0;
      if (this.started && !this.contractComplete) {
        this.syncHudProgress(false);
        this.updateOnboardingBanner();
      }
    }

    // Always render through EffectComposer (4x MSAA + ACESFilmic OutputPass + Vignette + SMAA)
    // so tone-mapping and silk-smooth anti-aliasing stay 100% consistent in all modes!
    this.composer.render();
  };
}
