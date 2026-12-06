export type ToolId = 'water' | 'foam' | 'turbo' | 'polish';

export type SurfaceType = 'metal' | 'ceramic' | 'stone' | 'wood' | 'glass' | 'rubber';

export type UpgradeId =
  | 'nozzleWidth'
  | 'pumpPressure'
  | 'foamPotency'
  | 'turboUnlock'
  | 'polisherUnlock'
  | 'contractBonus';

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  icon: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  isToolUnlock?: ToolId;
}

export interface RelicDef {
  id: string;
  index: number;
  name: string;
  tier: 1 | 2 | 3;
  tierLabel: string;
  subtitle: string;
  flavor: string;
  basePayout: number;
  rushTimeSec: number;
  mudIntensity: number;    // 0..1
  rustIntensity: number;   // 0..1 (0 = no rust, >0 = stubborn rust/moss)
  rustType: 'rust' | 'moss' | 'verdigris' | 'tar';
  recommendedToolHint?: string;
}

export interface RelicRecord {
  completed: boolean;
  stars: number;          // 1..3
  bestTimeSec: number;
  rushCleared: boolean;
}

export interface SaveState {
  version: number;
  coins: number;
  totalEarned: number;
  contractsCompleted: number;
  currentRelicIndex: number;
  unlockedTools: Record<ToolId, boolean>;
  upgrades: Record<UpgradeId, number>;
  records: Record<string, RelicRecord>;
  onboardingDone: boolean;
  settings: {
    volume: number;      // 0..1
    muted: boolean;
    theme: 'light' | 'dusk';
    quality: 'high' | 'balanced';
  };
}
