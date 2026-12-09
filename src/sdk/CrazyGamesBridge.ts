type AdType = 'midgame' | 'rewarded';

interface CrazyGamesSettings {
  muteAudio?: boolean;
  disableChat?: boolean;
}

interface CrazyGamesSDK {
  init: () => Promise<void>;
  environment?: string;
  game: {
    gameplayStart: () => void;
    gameplayStop: () => void;
    happytime: () => void;
    loadingStart?: () => void;
    loadingStop?: () => void;
    settings?: CrazyGamesSettings;
    addSettingsChangeListener?: (listener: (settings: CrazyGamesSettings) => void) => void;
  };
  ad: {
    requestAd: (
      type: AdType,
      callbacks: {
        adStarted?: () => void;
        adFinished?: () => void;
        adError?: (error: unknown) => void;
      }
    ) => void;
  };
  data?: {
    getItem: (key: string) => string | null;
    setItem: (key: string, value: string) => void;
    removeItem: (key: string) => void;
  };
}

declare global {
  interface Window {
    CrazyGames?: {
      SDK?: CrazyGamesSDK;
    };
  }
}

class CrazyGamesBridge {
  private sdk: CrazyGamesSDK | null = null;
  private initialized = false;
  private loadingStarted = false;
  private loadingStopped = false;
  private isPlaying = false;
  private isAdActive = false;
  private portalMuted = false;
  private onPauseForAd: (() => void) | null = null;
  private onResumeFromAd: (() => void) | null = null;
  private onPortalMuteChange: ((muted: boolean) => void) | null = null;

  public bindAudioLifecycle(onPause: () => void, onResume: () => void): void {
    this.onPauseForAd = onPause;
    this.onResumeFromAd = onResume;
  }

  public bindPortalMuteHandler(onChange: (muted: boolean) => void): void {
    this.onPortalMuteChange = onChange;
    onChange(this.portalMuted);
  }

  public async init(): Promise<void> {
    if (this.initialized) return;
    const candidate = window.CrazyGames?.SDK;
    if (!candidate) {
      this.initialized = true;
      return;
    }

    try {
      // Short timeout-protected init so local/offline builds never stall
      await Promise.race([
        candidate.init(),
        new Promise<void>((resolve) => setTimeout(resolve, 1200)),
      ]);
      this.sdk = candidate;
      this.syncPortalSettings();
    } catch {
      this.sdk = null;
    } finally {
      this.initialized = true;
    }
  }

  private syncPortalSettings(): void {
    if (!this.sdk?.game) return;
    try {
      const initialMute = Boolean(this.sdk.game.settings?.muteAudio);
      this.portalMuted = initialMute;
      this.onPortalMuteChange?.(initialMute);
      this.sdk.game.addSettingsChangeListener?.((settings) => {
        if (typeof settings?.muteAudio === 'boolean') {
          this.portalMuted = settings.muteAudio;
          this.onPortalMuteChange?.(this.portalMuted);
        }
      });
    } catch {
      // ignore outside portal
    }
  }

  public loadingStart(): void {
    if (this.loadingStarted) return;
    this.loadingStarted = true;
    try {
      this.sdk?.game?.loadingStart?.();
    } catch {
      // ignore outside portal
    }
  }

  public loadingStop(): void {
    if (this.loadingStopped) return;
    this.loadingStopped = true;
    try {
      this.sdk?.game?.loadingStop?.();
    } catch {
      // ignore outside portal
    }
  }

  public gameplayStart(): void {
    if (this.isPlaying) return;
    this.isPlaying = true;
    try {
      this.sdk?.game?.gameplayStart();
    } catch {
      // ignore outside portal
    }
  }

  public gameplayStop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    try {
      this.sdk?.game?.gameplayStop();
    } catch {
      // ignore outside portal
    }
  }

  public happytime(): void {
    try {
      this.sdk?.game?.happytime();
    } catch {
      // ignore outside portal
    }
  }

  public get adActive(): boolean {
    return this.isAdActive;
  }

  public requestMidgameAd(): Promise<void> {
    return new Promise((resolve) => {
      if (!this.sdk?.ad || this.isAdActive) {
        resolve();
        return;
      }

      const wasPlaying = this.isPlaying;
      this.gameplayStop();
      this.isAdActive = true;
      this.onPauseForAd?.();

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        this.isAdActive = false;
        this.onResumeFromAd?.();
        if (wasPlaying) this.gameplayStart();
        resolve();
      };

      const safety = setTimeout(done, 8000);

      try {
        this.sdk.ad.requestAd('midgame', {
          adStarted: () => {
            clearTimeout(safety);
          },
          adFinished: () => {
            clearTimeout(safety);
            done();
          },
          adError: () => {
            clearTimeout(safety);
            done();
          },
        });
      } catch {
        clearTimeout(safety);
        done();
      }
    });
  }

  public requestRewardedAd(): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.isAdActive) {
        resolve(false);
        return;
      }

      // If running outside CrazyGames portal (local dev/preview), simulate a short instant grant cleanly
      if (!this.sdk?.ad || this.sdk.environment === 'local') {
        resolve(true);
        return;
      }

      const wasPlaying = this.isPlaying;
      this.gameplayStop();
      this.isAdActive = true;
      this.onPauseForAd?.();

      let settled = false;
      const finish = (rewarded: boolean) => {
        if (settled) return;
        settled = true;
        this.isAdActive = false;
        this.onResumeFromAd?.();
        if (wasPlaying) this.gameplayStart();
        resolve(rewarded);
      };

      try {
        this.sdk.ad.requestAd('rewarded', {
          adStarted: () => {
            // audio already muted
          },
          adFinished: () => finish(true),
          adError: () => finish(false),
        });
      } catch {
        finish(false);
      }
    });
  }

  public saveData(key: string, json: string): void {
    try {
      this.sdk?.data?.setItem(key, json);
    } catch {
      // fallback below
    }
    try {
      localStorage.setItem(key, json);
    } catch {
      // storage full or restricted
    }
  }

  public loadData(key: string): string | null {
    try {
      const cloud = this.sdk?.data?.getItem(key);
      if (cloud) return cloud;
    } catch {
      // ignore
    }
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  public removeData(key: string): void {
    try {
      this.sdk?.data?.removeItem(key);
    } catch {
      // ignore
    }
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }
}

export const cgBridge = new CrazyGamesBridge();
