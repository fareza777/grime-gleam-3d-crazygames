import './styles.css';
import { GameEngine } from './game/GameEngine';
import { cgBridge } from './sdk/CrazyGamesBridge';

async function bootstrap(): Promise<void> {
  const bar = document.getElementById('loading-bar-fill')!;
  const loadingScreen = document.getElementById('loading-screen')!;
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

  bar.style.width = '30%';
  await cgBridge.init();
  cgBridge.loadingStart();
  bar.style.width = '65%';

  const engine = new GameEngine(canvas);
  bar.style.width = '100%';
  cgBridge.loadingStop();

  setTimeout(() => {
    loadingScreen.classList.add('hidden');
    engine.showTitle();
  }, 260);
}

void bootstrap();
