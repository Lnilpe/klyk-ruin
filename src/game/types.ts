export type ClassId = "guard" | "blade" | "shadow" | "mage" | "priest" | "hunter" | "monk" | "necro";
export type Rarity = "basic" | "common" | "uncommon" | "rare";
export type CardType = "attack" | "skill" | "power" | "curse";
export type NodeType = "combat" | "elite" | "shop" | "camp" | "event" | "boss";
export type Tier = "normal" | "elite" | "boss" | "mimic";

export type Op =
  | { t: "dmg"; n: number; hits?: number; to: "enemy" | "all" | "random" }
  | { t: "block"; n: number }
  | { t: "draw"; n: number }
  | { t: "energy"; n: number }
  | { t: "poison"; n: number; to: "enemy" | "all" }
  | { t: "weak"; n: number; to: "enemy" | "all" | "self" }
  | { t: "vuln"; n: number; to: "enemy" | "all" }
  | { t: "str"; n: number; who: "self" | "enemy" }
  | { t: "dex"; n: number }
  | { t: "heal"; n: number }
  | { t: "loseHp"; n: number }
  | { t: "exhaust" }
  | { t: "dmgIfPoison"; n: number; bonus: number }
  | { t: "dmgIfBlock"; n: number; bonus: number }
  | { t: "execute"; low: number; high: number; pct: number }
  | { t: "doublePoison"; floor: number };

export type CardDef = {
  id: string;
  name: string;
  type: CardType;
  cost: number;
  upCost?: number;
  classId: ClassId | "any";
  rarity: Rarity;
  target: "enemy" | "none";
  desc: string;
  upDesc: string;
  ops: Op[];
  upOps: Op[];
};

export type CardInst = { uid: string; id: string; upgraded: boolean };

export type Intent =
  | { k: "atk"; dmg: number; hits?: number }
  | { k: "blk"; n: number }
  | { k: "atkblk"; dmg: number; blk: number; hits?: number }
  | { k: "deb"; weak?: number; vuln?: number; poison?: number }
  | { k: "buff"; str?: number; blk?: number }
  | { k: "atkdeb"; dmg: number; hits?: number; weak?: number; vuln?: number; poison?: number };

export type FoeDef = {
  id: string;
  name: string;
  hp: number;
  pattern: Intent[];
};

export type Foe = {
  uid: string;
  defId: string;
  name: string;
  hp: number;
  maxHp: number;
  block: number;
  str: number;
  dex: number;
  weak: number;
  vuln: number;
  poison: number;
  pattern: Intent[];
  pi: number;
  boss: boolean;
  enraged: boolean;
};

export type Actor = {
  hp: number;
  maxHp: number;
  block: number;
  energy: number;
  maxEnergy: number;
  str: number;
  dex: number;
  weak: number;
  vuln: number;
  poison: number;
};

export type Fx = {
  id: string;
  text: string;
  tone: "dmg" | "block" | "heal" | "poison" | "buff";
  anchor: string;
};

export type Combat = {
  foes: Foe[];
  player: Actor;
  hand: CardInst[];
  draw: CardInst[];
  discard: CardInst[];
  exhaust: CardInst[];
  turn: number;
  phase: "player" | "enemy" | "win" | "lose";
  enemyPtr: number;
  openingBlock: number;
  log: string[];
  fx: Fx[];
  mode: "normal" | "mimic";
  encounterName: string;
  tier: Tier;
};

export type ShopCard = {
  uid: string;
  id: string;
  upgraded: boolean;
  price: number;
  sold: boolean;
};
export type ShopItem = { id: string; price: number; sold: boolean };
export type ShopStock = {
  cards: ShopCard[];
  relics: ShopItem[];
  potions: ShopItem[];
  removePrice: number;
  removed: boolean;
};

export type MapNode = {
  id: string;
  col: number;
  row: number;
  type: NodeType;
  next: string[];
  encounterId?: string;
  eventId?: string;
  shop?: ShopStock;
  campOffers?: string[];
  campUsed?: { heal: boolean; armor: boolean; craft: boolean; upgrade: boolean };
  cleared?: boolean;
};

export type ActMap = { act: number; nodes: MapNode[] };

export type EventRT = {
  id: string;
  stage: "menu" | "upgrade" | "remove" | "copy" | "swap";
  blurb: string;
};

export type Run = {
  classId: ClassId;
  hp: number;
  maxHp: number;
  gold: number;
  loot: number;
  deck: CardInst[];
  relics: string[];
  potions: (string | null)[];
  temper: number;
  armor: number;
  edge: boolean;
  act: number;
  map: ActMap;
  nodeId: string | null;
  phase: "map" | "combat" | "reward" | "shop" | "camp" | "event" | "over";
  victory: boolean;
  banked: boolean;
  combat: Combat | null;
  reward: string[] | null;
  event: EventRT | null;
  removes: number;
  nodesCleared: number;
  combatsWon: number;
  /** Сколько локаций в походе: 3 обычный, 5 дальний. Для рейда — номер его фона. */
  acts: number;
  mode: "run" | "raid";
  raidId: string | null;
  /** Лишние карты на первом ходу (награда за уровень аккаунта). */
  bonusDraw: number;
  gains: Gains | null;
};

export type Gains = {
  xp: number;
  gold: number;
  level: number;
  levelsUp: number;
  trophy: string | null;
  firstClear: boolean;
  achievements: string[];
};

export type Ranks = { vit: number; purse: number; temper: number; edge: number };

export type Meta = {
  v: 1;
  gold: number;
  unlocked: ClassId[];
  selected: ClassId;
  ranks: Record<ClassId, Ranks>;
  mastery: Record<string, true>;
  wins: number;
  runs: number;
  best: number;
  sound: boolean;
  helpSeen: boolean;
  /** Опыт аккаунта и всё, что с ним связано. */
  xp: number;
  raids: Record<string, number>;
  trophies: string[];
  trophy: string | null;
  ach: string[];
};

export type Encounter = {
  id: string;
  name: string;
  tier: Tier;
  act: number;
  foes: string[];
};

export type Aim =
  | null
  | { kind: "card"; uid: string }
  | { kind: "potion"; index: number };

export type Modal =
  | null
  | { kind: "pile"; title: string; cards: CardInst[] }
  | { kind: "abandon" }
  | { kind: "glossary" }
  | { kind: "relics" };
