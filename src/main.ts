import './styles.css';
import { GameEngine } from './game/GameEngine';
import { cgBridge } from './sdk/CrazyGamesBridge';

async function bootstrap(): Promise<void> {
  const bar = document.getElementById('loading-bar-fill')!;
  const loadingScreen = document.getElementById('loading-screen')!;
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

  bar.style.width = '35%';
  // Start SDK init concurrently — never stall boot waiting on external CDN
  const sdkInitPromise = cgBridge.init();
  await Promise.race([sdkInitPromise, new Promise<void>((resolve) => setTimeout(resolve, 120))]);
  cgBridge.loadingStart();
  bar.style.width = '70%';

  const engine = new GameEngine(canvas);
  bar.style.width = '100%';
  cgBridge.loadingStop();
  void sdkInitPromise.then(() => {
    cgBridge.loadingStop();
  });

  // Reveal live 3D workshop on the very next paint frame (zero artificial delay!)
  requestAnimationFrame(() => {
    loadingScreen.classList.add('hidden');
    engine.showTitle();
  });
}

void bootstrap();
