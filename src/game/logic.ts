import { ACHIEVEMENTS, RAIDS, accountPerks, levelInfo, type RaidDef } from "./extra";
import {
  ACTS,
  CARD,
  CARDS,
  CLASS,
  ENCOUNTER,
  ENCOUNTERS,
  EVENT,
  EVENTS,
  FOE,
  POTION,
  POTIONS,
  PRICE,
  RELIC,
  RELICS,
} from "./data";
import type {
  Actor,
  CardInst,
  ClassId,
  Combat,
  Encounter,
  Foe,
  Fx,
  Intent,
  MapNode,
  Meta,
  Op,
  Run,
  ShopStock,
  Tier,
} from "./types";

let seq = 1;
export function uid(): string {
  seq += 1;
  return `c${seq.toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function shuffle<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j]!;
    a[j] = t!;
  }
  return a;
}

function clone<T>(v: T): T {
  return structuredClone(v);
}

export function cardCost(inst: CardInst): number {
  const def = CARD[inst.id];
  if (!def || def.type === "curse") return 0;
  if (inst.upgraded && def.upCost != null) return def.upCost;
  return def.cost;
}

export function cardText(inst: CardInst): string {
  const def = CARD[inst.id];
  if (!def) return "";
  return inst.upgraded ? def.upDesc : def.desc;
}

function pushFx(c: Combat, text: string, tone: Fx["tone"], anchor: string) {
  c.fx = [...c.fx, { id: uid(), text, tone, anchor }].slice(-14);
}

function say(c: Combat, line: string) {
  c.log = [...c.log, line].slice(-8);
}

function living(c: Combat): Foe[] {
  return c.foes.filter((f) => f.hp > 0);
}

function strike(
  attacker: { str: number; weak: number },
  defender: { hp: number; block: number; vuln: number },
  base: number,
): { hpLoss: number; blocked: number } {
  let n = base + attacker.str;
  if (n < 0) n = 0;
  if (attacker.weak > 0) n = Math.floor(n * 0.75);
  if (defender.vuln > 0) n = Math.floor(n * 1.5);
  const blocked = Math.min(defender.block, n);
  defender.block -= blocked;
  const hpLoss = n - blocked;
  defender.hp -= hpLoss;
  return { hpLoss, blocked };
}

function splash(c: Combat, anchor: string, hpLoss: number, blocked: number) {
  if (hpLoss > 0) pushFx(c, `−${hpLoss}`, "dmg", anchor);
  else if (blocked > 0) pushFx(c, "Блок", "block", anchor);
  else pushFx(c, "0", "dmg", anchor);
}

function gainBlock(c: Combat, who: { block: number; dex: number }, n: number, anchor: string) {
  const amt = Math.max(0, n + who.dex);
  who.block += amt;
  if (amt > 0) pushFx(c, `+${amt}`, "block", anchor);
}

function healActor(c: Combat, who: { hp: number; maxHp: number }, n: number, anchor: string) {
  const before = who.hp;
  who.hp = Math.min(who.maxHp, who.hp + n);
  const got = who.hp - before;
  if (got > 0) pushFx(c, `+${got}`, "heal", anchor);
}

function markEnrage(c: Combat, foe: Foe) {
  if (foe.boss && !foe.enraged && foe.hp > 0 && foe.hp <= foe.maxHp / 2) {
    foe.enraged = true;
    foe.str += 2;
    say(c, `${foe.name} впадает в ярость. +2 силы.`);
    pushFx(c, "+2 силы", "buff", foe.uid);
  }
}

function pickTargets(c: Combat, to: "enemy" | "all" | "random", tid: string | null): Foe[] {
  const alive = living(c);
  if (to === "all") return alive;
  if (to === "random") {
    if (!alive.length) return [];
    return [alive[Math.floor(Math.random() * alive.length)]!];
  }
  const one = alive.find((f) => f.uid === tid) ?? alive[0];
  return one ? [one] : [];
}

function hitFoe(c: Combat, foe: Foe, base: number) {
  const res = strike(c.player, foe, base);
  splash(c, foe.uid, res.hpLoss, res.blocked);
  if (foe.hp <= 0) {
    foe.hp = 0;
    say(c, `${foe.name} падает.`);
  }
  markEnrage(c, foe);
}

function applyOps(c: Combat, ops: Op[], tid: string | null) {
  for (const op of ops) {
    if (op.t === "dmg") {
      const hits = op.hits ?? 1;
      for (let h = 0; h < hits; h++) {
        for (const foe of pickTargets(c, op.to, tid)) {
          if (foe.hp <= 0) continue;
          hitFoe(c, foe, op.n);
        }
      }
    } else if (op.t === "dmgIfPoison") {
      const foe = pickTargets(c, "enemy", tid)[0];
      if (foe) hitFoe(c, foe, op.n + (foe.poison > 0 ? op.bonus : 0));
    } else if (op.t === "dmgIfBlock") {
      const foe = pickTargets(c, "enemy", tid)[0];
      if (foe) hitFoe(c, foe, op.n + (c.player.block > 0 ? op.bonus : 0));
    } else if (op.t === "execute") {
      const foe = pickTargets(c, "enemy", tid)[0];
      if (foe) hitFoe(c, foe, foe.hp / foe.maxHp <= op.pct ? op.high : op.low);
    } else if (op.t === "block") {
      gainBlock(c, c.player, op.n, "player");
    } else if (op.t === "draw") {
      drawCards(c, op.n);
    } else if (op.t === "energy") {
      c.player.energy += op.n;
      pushFx(c, `+${op.n} эн.`, "buff", "player");
    } else if (op.t === "poison") {
      for (const foe of pickTargets(c, op.to, tid)) {
        foe.poison += op.n;
        pushFx(c, `Яд ${foe.poison}`, "poison", foe.uid);
      }
    } else if (op.t === "weak") {
      if (op.to === "self") {
        c.player.weak += op.n;
        pushFx(c, `Слабость ${c.player.weak}`, "buff", "player");
      } else {
        for (const foe of pickTargets(c, op.to, tid)) {
          foe.weak += op.n;
          pushFx(c, `Слабость ${foe.weak}`, "buff", foe.uid);
        }
      }
    } else if (op.t === "vuln") {
      for (const foe of pickTargets(c, op.to, tid)) {
        foe.vuln += op.n;
        pushFx(c, `Уязв. ${foe.vuln}`, "buff", foe.uid);
      }
    } else if (op.t === "str") {
      if (op.who === "self") {
        c.player.str += op.n;
        pushFx(c, `+${op.n} силы`, "buff", "player");
      } else {
        const foe = pickTargets(c, "enemy", tid)[0];
        if (foe) {
          foe.str += op.n;
          pushFx(c, `+${op.n} силы`, "buff", foe.uid);
        }
      }
    } else if (op.t === "dex") {
      c.player.dex += op.n;
      pushFx(c, `+${op.n} ловк.`, "buff", "player");
    } else if (op.t === "heal") {
      healActor(c, c.player, op.n, "player");
    } else if (op.t === "loseHp") {
      c.player.hp = Math.max(0, c.player.hp - op.n);
      pushFx(c, `−${op.n}`, "dmg", "player");
    } else if (op.t === "doublePoison") {
      const foe = pickTargets(c, "enemy", tid)[0];
      if (foe) {
        foe.poison = foe.poison > 0 ? foe.poison * 2 : op.floor;
        pushFx(c, `Яд ${foe.poison}`, "poison", foe.uid);
      }
    }
  }
}

function drawCards(c: Combat, n: number) {
  let noted = false;
  for (let i = 0; i < n; i++) {
    if (c.draw.length === 0) {
      if (c.discard.length === 0) break;
      c.draw = shuffle(c.discard);
      c.discard = [];
      if (!noted) {
        say(c, "Сброс перемешан в колоду.");
        noted = true;
      }
    }
    const card = c.draw.pop();
    if (!card) break;
    if (c.hand.length >= 10) {
      c.discard.push(card);
      say(c, "Рука полна — карта уходит в сброс.");
    } else c.hand.push(card);
  }
}

function spawnFoe(defId: string, boss: boolean): Foe {
  const def = FOE[defId]!;
  return {
    uid: uid(),
    defId,
    name: def.name,
    hp: def.hp,
    maxHp: def.hp,
    block: 0,
    str: 0,
    dex: 0,
    weak: 0,
    vuln: 0,
    poison: 0,
    pattern: def.pattern.map((p) => ({ ...p })),
    pi: 0,
    boss,
    enraged: false,
  };
}

function beginPlayerTurn(run: Run) {
  const c = run.combat!;
  c.turn += 1;
  c.player.block = 0;
  if (c.player.poison > 0) {
    const n = c.player.poison;
    c.player.hp -= n;
    c.player.poison -= 1;
    pushFx(c, `−${n}`, "poison", "player");
    say(c, `Отравление: ${n}.`);
  }
  if (c.player.hp <= 0) {
    c.player.hp = 0;
    c.phase = "lose";
    say(c, "Вы падаете.");
    return;
  }
  if (c.turn === 1 && c.openingBlock > 0) {
    c.player.block += c.openingBlock;
    pushFx(c, `+${c.openingBlock}`, "block", "player");
  }
  const crown = run.relics.includes("t_crown");
  const bonusEnergy = c.turn === 1 && (run.relics.includes("ring") || crown) ? 1 : 0;
  c.player.energy = c.player.maxEnergy + bonusEnergy;
  let extra = 0;
  if (c.turn === 1 && (run.relics.includes("diary") || crown)) extra += 1;
  if (c.turn === 1) extra += run.bonusDraw ?? 0;
  if (c.turn === 1 && run.relics.includes("t_storm")) extra += 2;
  if (run.relics.includes("moon")) extra += 1;
  if (run.relics.includes("pelt")) gainBlock(c, c.player, 3, "player");
  if (c.turn === 1 && run.edge) extra += 1;
  drawCards(c, 5 + extra);
  c.phase = "player";
  c.enemyPtr = 0;
  say(c, `Ваш ход ${c.turn}. Энергия: ${c.player.energy}.`);
}

export function startCombat(run: Run, encounter: Encounter, mode: "normal" | "mimic" = "normal"): Run {
  const next = clone(run);
  const opening = next.temper + next.armor + (next.relics.includes("seal") ? 6 : 0) + (next.relics.includes("t_leviathan") ? 10 : 0) + (next.relics.includes("t_ice") ? 8 : 0);
  const player: Actor = {
    hp: next.hp,
    maxHp: next.maxHp,
    block: 0,
    energy: 0,
    maxEnergy: 3,
    str: (next.relics.includes("fang") ? 1 : 0) + (next.relics.includes("pact") ? 1 : 0) + (next.relics.includes("t_titan") ? 2 : 0) + (next.relics.includes("t_blood") ? 3 : 0) + (next.relics.includes("horn") ? 1 : 0),
    dex: (next.relics.includes("t_bog") ? 2 : 0) + (next.relics.includes("t_ice") ? 1 : 0) + (next.relics.includes("boot") ? 1 : 0),
    weak: 0,
    vuln: 0,
    poison: 0,
  };
  const combat: Combat = {
    foes: encounter.foes.map((id) => spawnFoe(id, encounter.tier === "boss")),
    player,
    hand: [],
    draw: shuffle(next.deck.map((card) => ({ ...card }))),
    discard: [],
    exhaust: [],
    turn: 0,
    phase: "player",
    enemyPtr: 0,
    openingBlock: opening,
    log: [encounter.name],
    fx: [],
    mode,
    encounterName: encounter.name,
    tier: encounter.tier,
  };
  next.combat = combat;
  next.phase = "combat";
  if (next.relics.includes("gland") && combat.foes.length) {
    const foe = combat.foes[Math.floor(Math.random() * combat.foes.length)]!;
    foe.poison += 3;
    say(combat, `Ядовитая железа: ${foe.name} получает 3 яда.`);
  }
  for (const foe of combat.foes) {
    if (next.relics.includes("shard")) foe.vuln += 1;
    if (next.relics.includes("bell")) foe.weak += 1;
    if (next.relics.includes("fangtooth")) foe.poison += 2;
  }
  if (next.relics.includes("tinder")) {
    applyOps(combat, [{ t: "dmg", n: 6, to: "all" }], null);
    say(combat, "Огниво: 6 урона всем.");
  }
  beginPlayerTurn(next);
  return next;
}

export function playCard(
  run: Run,
  cardUid: string,
  targetId: string | null,
): { run: Run; error?: string; needTarget?: boolean } {
  if (run.phase !== "combat" || !run.combat || run.combat.phase !== "player") {
    return { run, error: "Сейчас нельзя разыграть карту." };
  }
  const inst = run.combat.hand.find((c) => c.uid === cardUid);
  const def = inst ? CARD[inst.id] : undefined;
  if (!inst || !def || def.type === "curse") return { run, error: "Эту карту нельзя разыграть." };
  if (cardCost(inst) > run.combat.player.energy) return { run, error: "Не хватает энергии." };
  const alive = run.combat.foes.filter((f) => f.hp > 0);
  let tid = targetId;
  if (def.target === "enemy") {
    if (!tid && alive.length === 1) tid = alive[0]!.uid;
    if (!tid || !alive.some((f) => f.uid === tid)) return { run, needTarget: true };
  }
  const next = clone(run);
  const c = next.combat!;
  const idx = c.hand.findIndex((card) => card.uid === cardUid);
  const played = c.hand[idx]!;
  const playedDef = CARD[played.id]!;
  c.player.energy -= cardCost(played);
  c.hand.splice(idx, 1);
  const ops = played.upgraded ? playedDef.upOps : playedDef.ops;
  const exhaust = playedDef.type === "power" || ops.some((op) => op.t === "exhaust");
  if (exhaust) c.exhaust.push(played);
  else c.discard.push(played);
  say(c, playedDef.name);
  applyOps(c, ops, tid);
  if (playedDef.type === "skill" && next.relics.includes("spike")) {
    applyOps(c, [{ t: "dmg", n: 3, to: "random" }], null);
  }
  if (c.player.hp <= 0) c.phase = "lose";
  else if (c.foes.every((f) => f.hp <= 0)) c.phase = "win";
  return { run: next };
}

export function endTurn(run: Run): Run {
  if (!run.combat || run.combat.phase !== "player") return run;
  const next = clone(run);
  const c = next.combat!;
  if (next.relics.includes("pendulum") && c.player.energy > 0) gainBlock(c, c.player, c.player.energy * 3, "player");
  c.discard.push(...c.hand);
  c.hand = [];
  if (c.player.weak > 0) c.player.weak -= 1;
  if (c.player.vuln > 0) c.player.vuln -= 1;
  c.phase = c.foes.every((f) => f.hp <= 0) ? "win" : "enemy";
  c.enemyPtr = 0;
  return next;
}

function performIntent(c: Combat, foe: Foe, intent: Intent) {
  const hit = (base: number, hits = 1) => {
    for (let i = 0; i < hits; i++) {
      if (c.player.hp <= 0) return;
      const res = strike(foe, c.player, base);
      splash(c, "player", res.hpLoss, res.blocked);
      if (c.player.hp < 0) c.player.hp = 0;
    }
  };
  if (intent.k === "atk") {
    say(c, `${foe.name} атакует.`);
    hit(intent.dmg, intent.hits ?? 1);
  } else if (intent.k === "blk") {
    gainBlock(c, foe, intent.n, foe.uid);
    say(c, `${foe.name} закрывается.`);
  } else if (intent.k === "atkblk") {
    say(c, `${foe.name} бьёт и закрывается.`);
    hit(intent.dmg, intent.hits ?? 1);
    gainBlock(c, foe, intent.blk, foe.uid);
  } else if (intent.k === "deb") {
    if (intent.weak) {
      c.player.weak += intent.weak;
      pushFx(c, `Слабость ${c.player.weak}`, "buff", "player");
    }
    if (intent.vuln) {
      c.player.vuln += intent.vuln;
      pushFx(c, `Уязв. ${c.player.vuln}`, "buff", "player");
    }
    if (intent.poison) {
      c.player.poison += intent.poison;
      pushFx(c, `Яд ${c.player.poison}`, "poison", "player");
    }
    say(c, `${foe.name} накладывает слабость.`);
  } else if (intent.k === "buff") {
    if (intent.str) {
      foe.str += intent.str;
      pushFx(c, `+${intent.str} силы`, "buff", foe.uid);
    }
    if (intent.blk) gainBlock(c, foe, intent.blk, foe.uid);
    say(c, `${foe.name} собирается с силами.`);
  } else if (intent.k === "atkdeb") {
    say(c, `${foe.name} атакует исподтишка.`);
    hit(intent.dmg, intent.hits ?? 1);
    if (intent.weak) c.player.weak += intent.weak;
    if (intent.vuln) c.player.vuln += intent.vuln;
    if (intent.poison) {
      c.player.poison += intent.poison;
      pushFx(c, `Яд ${c.player.poison}`, "poison", "player");
    }
  }
}

function actFoe(c: Combat, foe: Foe) {
  foe.block = 0;
  if (foe.poison > 0 && foe.hp > 0) {
    const n = foe.poison;
    foe.hp = Math.max(0, foe.hp - n);
    foe.poison -= 1;
    pushFx(c, `−${n}`, "poison", foe.uid);
    say(c, `${foe.name}: яд ${n}.`);
    if (foe.hp <= 0) {
      say(c, `${foe.name} пал от яда.`);
      return;
    }
  }
  const intent = foe.pattern[foe.pi % foe.pattern.length]!;
  foe.pi += 1;
  performIntent(c, foe, intent);
  if (foe.hp <= 0) return;
  if (foe.weak > 0) foe.weak -= 1;
  if (foe.vuln > 0) foe.vuln -= 1;
  markEnrage(c, foe);
}

export function enemyStep(run: Run): Run {
  if (!run.combat || run.combat.phase !== "enemy") return run;
  const next = clone(run);
  const c = next.combat!;
  let i = c.enemyPtr;
  while (i < c.foes.length && c.foes[i]!.hp <= 0) i++;
  if (i >= c.foes.length) {
    beginPlayerTurn(next);
    return next;
  }
  actFoe(c, c.foes[i]!);
  if (c.player.hp <= 0) {
    c.phase = "lose";
    return next;
  }
  if (c.foes.every((f) => f.hp <= 0)) {
    c.phase = "win";
    return next;
  }
  let p = i + 1;
  while (p < c.foes.length && c.foes[p]!.hp <= 0) p++;
  if (p >= c.foes.length) beginPlayerTurn(next);
  else {
    c.enemyPtr = p;
    c.phase = "enemy";
  }
  return next;
}

export function intentView(foe: Foe, player: Actor): { kind: "atk" | "def" | "mix" | "deb" | "buff"; text: string } {
  const intent = foe.pattern[foe.pi % foe.pattern.length]!;
  const hit = (base: number, hits = 1) => {
    let n = base + foe.str;
    if (n < 0) n = 0;
    if (foe.weak > 0) n = Math.floor(n * 0.75);
    if (player.vuln > 0) n = Math.floor(n * 1.5);
    return hits > 1 ? `${n}×${hits}` : `${n}`;
  };
  if (intent.k === "atk") return { kind: "atk", text: hit(intent.dmg, intent.hits ?? 1) };
  if (intent.k === "blk") return { kind: "def", text: `${intent.n}` };
  if (intent.k === "atkblk") return { kind: "mix", text: `${hit(intent.dmg, intent.hits ?? 1)} · ${intent.blk}` };
  if (intent.k === "deb") return { kind: "deb", text: "Дебафф" };
  if (intent.k === "buff") return { kind: "buff", text: intent.str ? `+${intent.str} силы` : "Защита" };
  return { kind: "atk", text: hit(intent.dmg, intent.hits ?? 1) };
}

function gainGold(run: Run, n: number) {
  run.gold += n;
  run.loot += n;
}

function spend(run: Run, n: number): boolean {
  if (run.gold < n) return false;
  run.gold -= n;
  run.loot = Math.max(0, run.loot - n);
  return true;
}

function giveRelic(run: Run, id: string): boolean {
  if (!RELIC[id] || run.relics.includes(id)) return false;
  run.relics.push(id);
  if (id === "pilgrim") {
    run.maxHp += 10;
    run.hp += 10;
  }
  if (id === "heartd") {
    run.maxHp += 14;
    run.hp += 14;
  }
  if (id === "coin") run.gold += 40;
  if (id === "pact") {
    run.maxHp = Math.max(24, run.maxHp - 8);
    run.hp = Math.min(run.hp, run.maxHp);
  }
  return true;
}

export function randomRelic(run: Run): string | null {
  const pool = RELICS.filter((r) => !run.relics.includes(r.id));
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)]!.id;
}

function goldReward(tier: Tier): number {
  const span = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
  if (tier === "boss") return span(78, 96);
  if (tier === "elite") return span(40, 52);
  if (tier === "mimic") return span(18, 26);
  return span(16, 24);
}

function rarityRoll(): "common" | "uncommon" | "rare" {
  const x = Math.random();
  if (x < 0.12) return "rare";
  if (x < 0.42) return "uncommon";
  return "common";
}

function cardPool(classId: ClassId, rarity: string, colorless: boolean) {
  return CARDS.filter(
    (c) =>
      c.rarity === rarity &&
      c.type !== "curse" &&
      c.rarity !== "basic" &&
      (colorless ? c.classId === "any" : c.classId === classId),
  );
}

function rollCardId(classId: ClassId): string {
  const colorless = Math.random() < 0.18;
  let rarity = rarityRoll();
  for (let i = 0; i < 3; i++) {
    const pool = cardPool(classId, rarity, colorless);
    if (pool.length) return pool[Math.floor(Math.random() * pool.length)]!.id;
    rarity = rarity === "rare" ? "uncommon" : "common";
  }
  const fallback = CARDS.find((c) => c.classId === classId && c.rarity === "common");
  return fallback?.id ?? "c_precise";
}

export function rollCards(classId: ClassId, count: number): string[] {
  const out: string[] = [];
  let guard = 0;
  while (out.length < count && guard < 40) {
    guard += 1;
    const id = rollCardId(classId);
    if (!out.includes(id)) out.push(id);
  }
  return out;
}

function rareClassCard(classId: ClassId): string {
  const pool = CARDS.filter((c) => c.classId === classId && c.rarity === "rare");
  return (pool[Math.floor(Math.random() * pool.length)] ?? CARDS.find((c) => c.classId === classId))!.id;
}

function uncommonClassCard(classId: ClassId): string {
  const pool = CARDS.filter((c) => c.classId === classId && (c.rarity === "uncommon" || c.rarity === "rare"));
  return pool[Math.floor(Math.random() * pool.length)]!.id;
}

export function bankRun(meta: Meta, run: Run): { meta: Meta; run: Run } {
  if (run.banked) return { meta, run: { ...run, phase: "over", combat: null } };
  const raid = run.mode === "raid" ? RAIDS.find((r) => r.id === run.raidId) : undefined;
  const first = !!raid && run.victory && (meta.raids?.[raid.id] ?? 0) === 0;
  const share = first ? 1 : 0.5;
  let xp = run.nodesCleared * 8 + run.combatsWon * 6 + (run.victory ? 150 + Math.max(0, (run.acts ?? 3) - 3) * 40 : 0);
  let bonusGold = 0;
  let trophy: string | null = null;
  const raids = { ...(meta.raids ?? {}) };
  let trophies = meta.trophies ?? [];
  if (raid) {
    xp = run.combatsWon * 20 + (run.victory ? Math.round(raid.xp * share) : 0);
    if (run.victory) {
      bonusGold = Math.round(raid.gold * share);
      raids[raid.id] = (raids[raid.id] ?? 0) + 1;
      if (!trophies.includes(raid.trophy)) {
        trophies = [...trophies, raid.trophy];
        trophy = raid.trophy;
      }
    }
  }
  const plainRun = !raid;
  const probe: Meta = { ...meta, raids, runs: meta.runs + 1, wins: meta.wins + (run.victory && plainRun ? 1 : 0) };
  const owned = meta.ach ?? [];
  const fresh = ACHIEVEMENTS.filter((a) => !owned.includes(a.id) && a.check(probe, run));
  xp += fresh.reduce((t, a) => t + a.xp, 0);
  const before = levelInfo(meta.xp ?? 0).level;
  const after = levelInfo((meta.xp ?? 0) + xp).level;
  let levelGold = 0;
  for (let l = before + 1; l <= after; l++) levelGold += 40 * l;
  const score = run.act * 100 + run.nodesCleared;
  const plain = !raid;
  return {
    meta: {
      ...meta,
      gold: meta.gold + Math.max(0, run.loot) + bonusGold + levelGold,
      xp: (meta.xp ?? 0) + xp,
      raids,
      trophies,
      trophy: meta.trophy ?? trophy,
      ach: [...owned, ...fresh.map((a) => a.id)],
      runs: meta.runs + 1,
      wins: meta.wins + (run.victory && plain ? 1 : 0),
      best: plain ? Math.max(meta.best, score) : meta.best,
    },
    run: {
      ...run,
      banked: true,
      phase: "over",
      combat: null,
      gains: { xp, gold: bonusGold + levelGold, level: after, levelsUp: after - before, trophy, firstClear: first, achievements: fresh.map((a) => a.id) },
    },
  };
}

function clearCurrent(run: Run) {
  const node = run.map.nodes.find((n) => n.id === run.nodeId);
  if (node && !node.cleared) {
    node.cleared = true;
    run.nodesCleared += 1;
  }
}

export function conclude(meta: Meta, run: Run): { meta: Meta; run: Run } {
  if (!run.combat) return { meta, run };
  const phase = run.combat.phase;
  if (phase !== "win" && phase !== "lose") return { meta, run };
  if (phase === "lose") return bankRun(meta, { ...run, victory: false });
  const next = clone(run);
  const c = next.combat!;
  next.hp = Math.max(0, c.player.hp);
  next.maxHp = c.player.maxHp;
  gainGold(next, goldReward(c.tier) + (next.relics.includes("tooth") ? 10 : 0) + (next.relics.includes("compass") ? 8 : 0));
  if (next.relics.includes("moss")) next.hp = Math.min(next.maxHp, next.hp + 4);
  if (next.relics.includes("bloodcup")) next.hp = Math.min(next.maxHp, next.hp + 6);
  if (next.relics.includes("emberheart") && next.hp * 2 <= next.maxHp) next.hp = Math.min(next.maxHp, next.hp + 8);
  next.combatsWon += 1;
  const mode = c.mode;
  const tier = c.tier;
  next.combat = null;
  clearCurrent(next);
  if (tier === "boss" && (next.mode === "raid" || next.act >= (next.acts ?? 3))) {
    gainGold(next, 120);
    const relic = randomRelic(next);
    if (relic) giveRelic(next, relic);
    next.victory = true;
    return bankRun(meta, next);
  }
  if (mode === "mimic") {
    const relic = randomRelic(next);
    if (relic) giveRelic(next, relic);
    next.event = null;
    next.phase = "map";
    next.reward = null;
    return { meta, run: next };
  }
  const count = 3 + (next.relics.includes("pouch") ? 1 : 0) + accountPerks(levelInfo(meta.xp ?? 0).level).rewardCard;
  next.reward = rollCards(next.classId, count);
  next.phase = "reward";
  return { meta, run: next };
}

export function takeReward(meta: Meta, run: Run, cardId: string | null): Run {
  const next = clone(run);
  if (cardId && CARD[cardId] && CARD[cardId].type !== "curse") {
    next.deck.push({ uid: uid(), id: cardId, upgraded: !!meta.mastery[cardId] });
  }
  next.reward = null;
  const node = next.map.nodes.find((n) => n.id === next.nodeId);
  if (node?.type === "boss" && next.act < (next.acts ?? 3)) {
    next.act += 1;
    next.hp = Math.min(next.maxHp, next.hp + Math.round(next.maxHp * 0.3));
    next.map = generateMap(next.act);
    next.nodeId = null;
  }
  next.phase = "map";
  return next;
}

export function reachableIds(run: Run): string[] {
  if (run.phase !== "map") return [];
  if (!run.nodeId) return run.map.nodes.filter((n) => n.col === 0).map((n) => n.id);
  const cur = run.map.nodes.find((n) => n.id === run.nodeId);
  if (!cur) return [];
  return cur.next.filter((id) => run.map.nodes.some((n) => n.id === id && !n.cleared));
}

function makeShop(meta: Meta, run: Run): ShopStock {
  const cards: ShopStock["cards"] = [];
  let guard = 0;
  while (cards.length < 5 && guard < 30) {
    guard += 1;
    const id = rollCardId(run.classId);
    if (cards.some((c) => c.id === id)) continue;
    const upgraded = !!meta.mastery[id] || Math.random() < 0.2;
    const def = CARD[id]!;
    const price = PRICE[def.rarity] + (upgraded ? 22 : 0);
    cards.push({ uid: uid(), id, upgraded, price, sold: false });
  }
  const relics = shuffle(RELICS.filter((r) => !run.relics.includes(r.id)))
    .slice(0, 3)
    .map((r) => ({ id: r.id, price: r.price, sold: false }));
  const potions = shuffle(POTIONS)
    .slice(0, 2)
    .map((p) => ({ id: p.id, price: 48, sold: false }));
  return { cards, relics, potions, removePrice: 65 + run.removes * 20, removed: false };
}

function rollRelics(run: Run, n: number): string[] {
  return shuffle(RELICS.filter((r) => !run.relics.includes(r.id)))
    .slice(0, n)
    .map((r) => r.id);
}

export function generateMap(act: number): Run["map"] {
  const last = 5;
  const columns: number[][] = [];
  for (let col = 0; col <= last; col++) {
    const count = col === 0 ? 3 : Math.random() < 0.5 ? 2 : 3;
    columns.push(shuffle([0, 1, 2]).slice(0, count).sort((a, b) => a - b));
  }
  const nodes: MapNode[] = [];
  for (let col = 0; col <= last; col++) {
    for (const row of columns[col]!) {
      nodes.push({ id: `a${act}c${col}r${row}`, col, row, type: "combat", next: [] });
    }
  }
  const boss: MapNode = { id: `a${act}boss`, col: last + 1, row: 1, type: "boss", next: [] };
  nodes.push(boss);
  for (const node of nodes) {
    if (node.type === "boss") continue;
    if (node.col === last) {
      node.next = [boss.id];
      continue;
    }
    const nxt = nodes.filter((n) => n.col === node.col + 1);
    const sorted = nxt.slice().sort((a, b) => Math.abs(a.row - node.row) - Math.abs(b.row - node.row));
    if (sorted[0]) node.next.push(sorted[0].id);
    if (sorted[1] && Math.random() < 0.45 && Math.abs(sorted[1].row - node.row) <= 1) node.next.push(sorted[1].id);
  }
  for (const node of nodes) {
    if (node.col === 0) continue;
    if (nodes.some((n) => n.next.includes(node.id))) continue;
    const prev = nodes.filter((n) => n.col === node.col - 1);
    const best = prev.slice().sort((a, b) => Math.abs(a.row - node.row) - Math.abs(b.row - node.row))[0];
    if (best && !best.next.includes(node.id)) best.next.push(node.id);
  }
  const mids = () => nodes.filter((n) => n.col >= 1 && n.col <= last && n.type === "combat");
  const take = (pred: (n: MapNode) => boolean) => shuffle(mids().filter(pred))[0];
  const shop = take((n) => n.col >= 2 && n.col <= 4);
  if (shop) shop.type = "shop";
  const camp = take((n) => n.col >= 2);
  if (camp) camp.type = "camp";
  const camp2 = take((n) => n.col >= 3 && Math.abs(n.col - (camp?.col ?? 99)) >= 2);
  if (camp2) camp2.type = "camp";
  const ev1 = take((n) => n.col >= 1);
  if (ev1) ev1.type = "event";
  const ev2 = take((n) => n.col >= 2);
  if (ev2) ev2.type = "event";
  const el1 = take((n) => n.col >= 3);
  if (el1) el1.type = "elite";
  const el2 = take((n) => n.col >= 4);
  if (el2) el2.type = "elite";
  const used = new Set<string>();
  const pickEnc = (tier: "normal" | "elite" | "boss") => {
    const pool = ENCOUNTERS.filter((e) => e.act === act && e.tier === tier && !e.id.startsWith("r") && !used.has(e.id));
    const list = pool.length ? pool : ENCOUNTERS.filter((e) => e.act === act && e.tier === tier && !e.id.startsWith("r"));
    const enc = list[Math.floor(Math.random() * list.length)]!;
    used.add(enc.id);
    return enc.id;
  };
  const eventIds = shuffle(EVENTS.map((e) => e.id));
  let ei = 0;
  for (const n of nodes) {
    if (n.type === "combat") n.encounterId = pickEnc("normal");
    if (n.type === "elite") n.encounterId = pickEnc("elite");
    if (n.type === "boss") n.encounterId = `a${act}-boss`;
    if (n.type === "event") {
      n.eventId = eventIds[ei % eventIds.length];
      ei += 1;
    }
  }
  return { act, nodes };
}

export function startRun(meta: Meta, classId: ClassId, acts = 3): Run {
  const klass = CLASS[classId];
  const ranks = meta.ranks[classId];
  const perks = accountPerks(levelInfo(meta.xp ?? 0).level);
  const trophy = meta.trophy && (meta.trophies ?? []).includes(meta.trophy) ? meta.trophy : null;
  const maxHp = klass.hp + ranks.vit * 8 + perks.hp - (trophy === "t_blood" ? 10 : 0);
  return {
    classId,
    hp: maxHp,
    maxHp,
    gold: 42 + ranks.purse * 18 + perks.gold,
    loot: 0,
    deck: klass.starter.map((id) => ({ uid: uid(), id, upgraded: !!meta.mastery[id] })),
    relics: trophy ? [trophy] : [],
    potions: [perks.potion ? "heal" : null, null, null],
    temper: ranks.temper * 5,
    armor: 0,
    edge: ranks.edge > 0,
    act: 1,
    map: generateMap(1),
    nodeId: null,
    phase: "map",
    victory: false,
    banked: false,
    combat: null,
    reward: null,
    event: null,
    removes: 0,
    nodesCleared: 0,
    combatsWon: 0,
    acts,
    mode: "run",
    raidId: null,
    bonusDraw: perks.draw,
    gains: null,
  };
}

function generateRaidMap(raid: RaidDef): Run["map"] {
  const nodes: MapNode[] = raid.stages.map((stage, i) => {
    const last = i === raid.stages.length - 1;
    const enc = ENCOUNTER[stage];
    const type: MapNode["type"] = stage === "camp" ? "camp" : last ? "boss" : enc?.tier === "elite" ? "elite" : "combat";
    return {
      id: `rd${i}`,
      col: i,
      row: 1,
      type,
      next: last ? [] : [`rd${i + 1}`],
      ...(stage === "camp" ? {} : { encounterId: stage }),
    };
  });
  return { act: raid.act, nodes };
}

export function startRaid(meta: Meta, classId: ClassId, raidId: string): Run {
  const raid = RAIDS.find((r) => r.id === raidId)!;
  const base = startRun(meta, classId, raid.act);
  const picks = [uncommonClassCard(classId), uncommonClassCard(classId), rareClassCard(classId), rollCardId(classId), rollCardId(classId)];
  const deck = [...base.deck, ...picks.map((id) => ({ uid: uid(), id, upgraded: !!meta.mastery[id] }))];
  const maxHp = base.maxHp + 20;
  return {
    ...base,
    deck,
    maxHp,
    hp: maxHp,
    gold: 0,
    potions: ["heal", "stone", null],
    act: raid.act,
    mode: "raid",
    raidId,
    map: generateRaidMap(raid),
  };
}

export function enterNode(meta: Meta, run: Run, nodeId: string): { run: Run; error?: string } {
  if (run.phase !== "map") return { run, error: "Сначала закончите текущую стоянку." };
  if (!reachableIds(run).includes(nodeId)) return { run, error: "Сюда пока не пройти." };
  const next = clone(run);
  next.nodeId = nodeId;
  const node = next.map.nodes.find((n) => n.id === nodeId)!;
  if (node.type === "combat" || node.type === "elite" || node.type === "boss") {
    const enc = ENCOUNTER[node.encounterId ?? ""];
    if (!enc) return { run, error: "Встреча потерялась." };
    return { run: startCombat(next, enc) };
  }
  if (node.type === "shop") {
    node.shop ??= makeShop(meta, next);
    next.phase = "shop";
    return { run: next };
  }
  if (node.type === "camp") {
    node.campOffers ??= rollRelics(next, 3);
    node.campUsed ??= { heal: false, armor: false, craft: false, upgrade: false };
    next.phase = "camp";
    return { run: next };
  }
  next.phase = "event";
  next.event = { id: node.eventId ?? "wisps", stage: "menu", blurb: "" };
  return { run: next };
}

export function usePotion(
  run: Run,
  index: number,
  targetId: string | null,
): { run: Run; error?: string; needTarget?: boolean } {
  const id = run.potions[index];
  if (!id) return { run, error: "Пустой флакон." };
  const def = POTION[id];
  if (!def) return { run, error: "Неизвестное зелье." };
  const inFight = run.phase === "combat" && !!run.combat && run.combat.phase === "player";
  if (def.combatOnly && !inFight) return { run, error: "Это зелье только для боя." };
  if (def.needsTarget && inFight) {
    const alive = run.combat!.foes.filter((f) => f.hp > 0);
    if (!targetId && alive.length > 1) return { run, needTarget: true };
    if (!targetId && alive.length === 1) targetId = alive[0]!.uid;
  }
  const next = clone(run);
  next.potions[index] = null;
  const bonus = id === "heal" && next.relics.includes("chalice") ? 10 : 0;
  if (!inFight) {
    if (id === "heal") next.hp = Math.min(next.maxHp, next.hp + 22 + bonus);
    if (id === "tonic") next.hp = Math.min(next.maxHp, next.hp + 12);
    if (id === "luck") next.gold += 30;
    return { run: next };
  }
  const c = next.combat!;
  if (id === "heal") healActor(c, c.player, 22 + bonus, "player");
  if (id === "rage") {
    c.player.str += 2;
    pushFx(c, "+2 силы", "buff", "player");
  }
  if (id === "stone") gainBlock(c, c.player, 14, "player");
  if (id === "fire") applyOps(c, [{ t: "dmg", n: 12, to: "all" }], null);
  if (id === "spark") {
    c.player.energy += 2;
    pushFx(c, "+2 эн.", "buff", "player");
  }
  if (id === "venom") {
    const foe = c.foes.find((f) => f.uid === targetId && f.hp > 0) ?? living(c)[0];
    if (foe) {
      foe.poison += 6;
      pushFx(c, `Яд ${foe.poison}`, "poison", foe.uid);
    }
  }
  if (id === "dexp") {
    c.player.dex += 2;
    pushFx(c, "+2 ловк.", "buff", "player");
  }
  if (id === "sage") applyOps(c, [{ t: "draw", n: 3 }], null);
  if (id === "fog") applyOps(c, [{ t: "weak", n: 2, to: "all" }, { t: "vuln", n: 2, to: "all" }], null);
  if (id === "ice") applyOps(c, [{ t: "dmg", n: 8, to: "all" }, { t: "weak", n: 1, to: "all" }], null);
  if (id === "acid" || id === "bolt") {
    const foe = c.foes.find((f) => f.uid === targetId && f.hp > 0) ?? living(c)[0];
    if (foe) applyOps(c, id === "acid" ? [{ t: "poison", n: 9, to: "enemy" }] : [{ t: "dmg", n: 18, to: "enemy" }], foe.uid);
  }
  if (id === "tonic") {
    healActor(c, c.player, 12, "player");
    gainBlock(c, c.player, 8, "player");
  }
  if (id === "cleanse") {
    c.player.weak = 0;
    c.player.vuln = 0;
    c.player.poison = 0;
    gainBlock(c, c.player, 6, "player");
  }
  if (id === "luck") {
    next.gold += 30;
    pushFx(c, "+30 золота", "buff", "player");
  }
  if (id === "coal") {
    c.player.str += 3;
    c.player.hp -= 6;
    pushFx(c, "+3 силы", "buff", "player");
  }
  say(c, def.name);
  if (c.player.hp <= 0) c.phase = "lose";
  else if (c.foes.every((f) => f.hp <= 0)) c.phase = "win";
  return { run: next };
}

function shopOf(run: Run) {
  return run.map.nodes.find((n) => n.id === run.nodeId)?.shop;
}

export function buyCard(meta: Meta, run: Run, uidCard: string): { run: Run; error?: string } {
  if (run.phase !== "shop") return { run, error: "Это не лавка." };
  const next = clone(run);
  const item = shopOf(next)?.cards.find((c) => c.uid === uidCard);
  if (!item || item.sold) return { run, error: "Карта уже куплена." };
  if (!spend(next, item.price)) return { run, error: "Не хватает золота." };
  item.sold = true;
  next.deck.push({
    uid: uid(),
    id: item.id,
    upgraded: item.upgraded || !!meta.mastery[item.id],
  });
  return { run: next };
}

export function buyRelic(run: Run, id: string): { run: Run; error?: string } {
  if (run.phase !== "shop") return { run, error: "Это не лавка." };
  const next = clone(run);
  const item = shopOf(next)?.relics.find((r) => r.id === id);
  if (!item || item.sold) return { run, error: "Уже разобрали." };
  if (next.relics.includes(id)) return { run, error: "Такой артефакт уже есть." };
  if (!spend(next, item.price)) return { run, error: "Не хватает золота." };
  item.sold = true;
  giveRelic(next, id);
  return { run: next };
}

export function buyPotion(run: Run, id: string): { run: Run; error?: string } {
  if (run.phase !== "shop") return { run, error: "Это не лавка." };
  const slot = run.potions.findIndex((p) => p == null);
  if (slot < 0) return { run, error: "Нет свободного флакона." };
  const next = clone(run);
  const item = shopOf(next)?.potions.find((p) => p.id === id && !p.sold);
  if (!item) return { run, error: "Зелье уже куплено." };
  if (!spend(next, item.price)) return { run, error: "Не хватает золота." };
  item.sold = true;
  const empty = next.potions.findIndex((p) => p == null);
  next.potions[empty] = id;
  return { run: next };
}

export function removeForGold(run: Run, cardUid: string): { run: Run; error?: string } {
  if (run.phase !== "shop") return { run, error: "Это не лавка." };
  const next = clone(run);
  const shop = shopOf(next);
  if (!shop || shop.removed) return { run, error: "Здесь уже убрали карту." };
  if (next.deck.length <= 5) return { run, error: "В колоде должно остаться хотя бы 5 карт." };
  if (!next.deck.some((c) => c.uid === cardUid)) return { run, error: "Нет такой карты." };
  if (!spend(next, shop.removePrice)) return { run, error: "Не хватает золота." };
  next.deck = next.deck.filter((c) => c.uid !== cardUid);
  next.removes += 1;
  shop.removed = true;
  return { run: next };
}

export function leavePlace(run: Run): Run {
  const next = clone(run);
  clearCurrent(next);
  next.phase = "map";
  next.event = null;
  return next;
}

export function campHeal(run: Run): { run: Run; error?: string } {
  const next = clone(run);
  const node = next.map.nodes.find((n) => n.id === next.nodeId);
  if (!node?.campUsed || node.campUsed.heal) return { run, error: "Костёр уже погас." };
  const gain = Math.max(8, Math.round(next.maxHp * 0.3));
  next.hp = Math.min(next.maxHp, next.hp + gain);
  node.campUsed.heal = true;
  return { run: next, error: `Восстановлено ${gain} здоровья.` };
}

export function campArmor(run: Run): { run: Run; error?: string } {
  const next = clone(run);
  const node = next.map.nodes.find((n) => n.id === next.nodeId);
  if (!node?.campUsed || node.campUsed.armor) return { run, error: "Доспех уже закалён." };
  if (next.armor >= 18) return { run, error: "Броня и так звенит на пределе." };
  next.armor = Math.min(18, next.armor + 6);
  node.campUsed.armor = true;
  return { run: next, error: `В начале каждого боя +${next.armor} блока.` };
}

export function campCraft(run: Run, relicId: string): { run: Run; error?: string } {
  const next = clone(run);
  const node = next.map.nodes.find((n) => n.id === next.nodeId);
  if (!node?.campUsed || node.campUsed.craft) return { run, error: "Верстак уже остыл." };
  if (!node.campOffers?.includes(relicId)) return { run, error: "Этого обломка здесь нет." };
  if (!giveRelic(next, relicId)) return { run, error: "Артефакт не дался." };
  node.campUsed.craft = true;
  return { run: next, error: `Собрано: ${RELIC[relicId]?.name ?? "артефакт"}.` };
}

export function upgradeCard(run: Run, cardUid: string, from: "camp" | "event"): { run: Run; error?: string } {
  const next = clone(run);
  const card = next.deck.find((c) => c.uid === cardUid);
  const def = card ? CARD[card.id] : undefined;
  if (!card || !def || def.type === "curse") return { run, error: "Эту карту нельзя улучшить." };
  if (card.upgraded) return { run, error: "Уже улучшена." };
  if (from === "camp") {
    const node = next.map.nodes.find((n) => n.id === next.nodeId);
    if (!node?.campUsed || node.campUsed.upgrade) return { run, error: "Точильный камень истёрт." };
    node.campUsed.upgrade = true;
  }
  card.upgraded = true;
  if (from === "event") {
    clearCurrent(next);
    next.phase = "map";
    next.event = null;
  }
  return { run: next, error: `${def.name} стала сильнее.` };
}

export type ChoiceView = { label: string; detail: string; disabled: boolean };

export function eventChoices(run: Run): ChoiceView[] {
  const ev = run.event ? EVENT[run.event.id] : undefined;
  if (!ev) return [];
  const hasPotion = run.potions.some(Boolean);
  const canRemove = run.deck.length > 5;
  const canUpgrade = run.deck.some((c) => !c.upgraded && CARD[c.id]?.type !== "curse");
  return ev.choices.map((ch, i) => {
    let disabled = false;
    if (ev.id === "altar" && i === 0) disabled = run.hp <= 8;
    if (ev.id === "chest" && i === 1) disabled = run.gold < 35;
    if (ev.id === "wounded" && i === 0) disabled = !hasPotion;
    if (ev.id === "smith" && i === 0) disabled = !canUpgrade;
    if (ev.id === "smith" && i === 1) disabled = !canRemove;
    if (ev.id === "mirror" && i === 0) disabled = run.deck.length === 0;
    if (ev.id === "deserters" && i === 0) disabled = !canRemove;
    return { ...ch, disabled };
  });
}

function addCard(run: Run, id: string, metaMastery: boolean) {
  run.deck.push({ uid: uid(), id, upgraded: metaMastery });
}

export function eventChoose(meta: Meta, run: Run, index: number): { run: Run; error?: string; dead?: boolean } {
  if (!run.event || run.event.stage !== "menu") return { run, error: "Сейчас нечего выбирать." };
  const views = eventChoices(run);
  if (!views[index] || views[index].disabled) return { run, error: "Этот путь закрыт." };
  const id = run.event.id;
  if (id === "smith" && index === 0) {
    const next = clone(run);
    next.event!.stage = "upgrade";
    return { run: next };
  }
  if (id === "smith" && index === 1) {
    const next = clone(run);
    next.event!.stage = "remove";
    return { run: next };
  }
  if (id === "mirror" && index === 0) {
    const next = clone(run);
    next.event!.stage = "copy";
    return { run: next };
  }
  if (id === "deserters" && index === 0) {
    const next = clone(run);
    next.event!.stage = "swap";
    return { run: next };
  }
  const next = clone(run);
  const finish = (blurb: string) => {
    clearCurrent(next);
    next.phase = "map";
    next.event = null;
    return { run: next, error: blurb };
  };
  if (id === "altar" && index === 0) {
    next.hp -= 8;
    const cid = rareClassCard(next.classId);
    addCard(next, cid, !!meta.mastery[cid]);
    return finish(`Кровь принята. В колоде: ${CARD[cid]!.name}.`);
  }
  if (id === "altar") return finish("Алтарь остаётся тёплым за спиной.");
  if (id === "chest" && index === 0) {
    return { run: startCombat(next, ENCOUNTER["mimic"]!, "mimic") };
  }
  if (id === "chest" && index === 1) {
    if (!spend(next, 35)) return { run, error: "Не хватает золота." };
    const relic = randomRelic(next);
    if (relic) giveRelic(next, relic);
    return finish(relic ? `Внутри: ${RELIC[relic]!.name}.` : "Сундук пуст — золото всё равно ушло.");
  }
  if (id === "chest") return finish("Зубы щёлкают вслед.");
  if (id === "wounded" && index === 0) {
    const pi = next.potions.findIndex(Boolean);
    if (pi >= 0) next.potions[pi] = null;
    gainGold(next, 45);
    return finish("Следопыт оставляет кошель. +45 золота.");
  }
  if (id === "wounded" && index === 1) {
    next.hp = Math.max(0, next.hp - 6);
    const cid = uncommonClassCard(next.classId);
    addCard(next, cid, !!meta.mastery[cid]);
    if (next.hp <= 0) {
      next.victory = false;
      next.phase = "over";
      return { run: next, dead: true, error: "Следопыт оказался не так слаб." };
    }
    return finish(`Вы забираете «${CARD[cid]!.name}». −6 здоровья.`);
  }
  if (id === "wounded") return finish("Вы киваете и идёте дальше.");
  if (id === "idol" && index === 0) {
    if (Math.random() < 0.5) {
      const relic = randomRelic(next);
      if (relic) giveRelic(next, relic);
      return finish(relic ? `Идол отдаёт ${RELIC[relic]!.name}.` : "Идол пуст, но вы целы.");
    }
    next.hp = Math.max(0, next.hp - 12);
    if (next.hp <= 0) {
      next.victory = false;
      next.phase = "over";
      return { run: next, dead: true, error: "Идол забирает вас целиком." };
    }
    return finish("Идол кусает. −12 здоровья.");
  }
  if (id === "idol" && index === 1) {
    gainGold(next, 25);
    return finish("Каменная крошка. +25 золота.");
  }
  if (id === "idol") return finish("Зубы идола остаются сомкнутыми.");
  if (id === "smith") return finish("Кузнец гасит огонь.");
  if (id === "spring" && index === 0) {
    next.hp = next.maxHp;
    addCard(next, "x_doubt", false);
    return finish("Вы полны сил. И сомнения.");
  }
  if (id === "spring" && index === 1) {
    next.hp = Math.min(next.maxHp, next.hp + 12);
    return finish("Глоток возвращает 12 здоровья.");
  }
  if (id === "spring") return finish("Вода остаётся слишком тихой.");
  if (id === "wisps" && index === 0) {
    const pool = CARDS.filter((c) => c.classId === "any" && c.type !== "curse");
    const cid = pool[Math.floor(Math.random() * pool.length)]!.id;
    addCard(next, cid, !!meta.mastery[cid]);
    return finish(`Огонёк становится картой «${CARD[cid]!.name}».`);
  }
  if (id === "wisps" && index === 1) {
    next.hp = Math.min(next.maxHp, next.hp + 8);
    gainGold(next, 20);
    return finish("Свет ведёт к мелочи. +8 здоровья, +20 золота.");
  }
  if (id === "wisps") return finish("Стая рассыпается.");
  if (id === "mirror" && index === 1) {
    gainGold(next, 18);
    return finish("Осколки стоят 18 золота.");
  }
  if (id === "mirror") return finish("Стекло гаснет.");
  if (id === "deserters" && index === 1) {
    gainGold(next, 30);
    addCard(next, "x_doubt", false);
    return finish("+30 золота и чужое сомнение в колоде.");
  }
  if (id === "deserters") return finish("Лагерь остаётся пустым.");
  return finish("Вы идёте дальше.");
}

export function eventBack(run: Run): Run {
  if (!run.event) return run;
  const next = clone(run);
  next.event!.stage = "menu";
  return next;
}

export function eventPick(meta: Meta, run: Run, cardUid: string): { run: Run; error?: string } {
  if (!run.event) return { run, error: "Событие уже кончилось." };
  if (run.event.stage === "upgrade") return upgradeCard(run, cardUid, "event");
  const next = clone(run);
  const card = next.deck.find((c) => c.uid === cardUid);
  if (!card) return { run, error: "Нет такой карты." };
  if (next.event!.stage === "remove" || next.event!.stage === "swap") {
    if (next.deck.length <= 5) return { run, error: "В колоде должно остаться хотя бы 5 карт." };
    next.deck = next.deck.filter((c) => c.uid !== cardUid);
    if (next.event!.stage === "swap") {
      const cid = uncommonClassCard(next.classId);
      addCard(next, cid, !!meta.mastery[cid]);
      clearCurrent(next);
      next.phase = "map";
      next.event = null;
      return { run: next, error: `Взамен: ${CARD[cid]!.name}.` };
    }
    clearCurrent(next);
    next.phase = "map";
    next.event = null;
    return { run: next, error: "Карта выброшена." };
  }
  if (next.event!.stage === "copy") {
    next.deck.push({ uid: uid(), id: card.id, upgraded: card.upgraded });
    clearCurrent(next);
    next.phase = "map";
    next.event = null;
    return { run: next, error: `Копия: ${CARD[card.id]?.name}.` };
  }
  return { run, error: "Нечего выбирать." };
}

export function actName(act: number): string {
  return ACTS[act - 1]?.name ?? "Руины";
}

export function emptyMeta(): Meta {
  const ranks = { vit: 0, purse: 0, temper: 0, edge: 0 };
  return {
    v: 1,
    gold: 40,
    unlocked: ["guard"],
    selected: "guard",
    ranks: {
      guard: { ...ranks },
      blade: { ...ranks },
      shadow: { ...ranks },
      mage: { ...ranks },
      priest: { ...ranks },
      hunter: { ...ranks },
      monk: { ...ranks },
      necro: { ...ranks },
    },
    mastery: {},
    wins: 0,
    runs: 0,
    best: 0,
    sound: true,
    helpSeen: false,
    xp: 0,
    raids: {},
    trophies: [],
    trophy: null,
    ach: [],
  };
}
