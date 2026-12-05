import { create } from "zustand";
import { setSound, sfx } from "./audio";
import { RAIDS, levelInfo } from "./extra";
import { CARD, CLASS, MASTERY_COST, RANK_COST } from "./data";
import {
  bankRun,
  buyCard,
  buyPotion,
  buyRelic,
  campArmor,
  campCraft,
  campHeal,
  conclude,
  emptyMeta,
  endTurn,
  enemyStep,
  enterNode,
  eventBack,
  eventChoose,
  eventPick,
  leavePlace,
  playCard,
  removeForGold,
  startRaid,
  startRun,
  takeReward,
  upgradeCard,
  usePotion,
} from "./logic";
import type { Aim, ClassId, Meta, Modal, Run } from "./types";

const KEY = "klyk-ruins-save-v1";

type State = {
  meta: Meta;
  run: Run | null;
  aim: Aim;
  toast: string;
  modal: Modal;
  shopRemove: boolean;
  hydrate: () => void;
  dismissHelp: () => void;
  toggleSound: () => void;
  selectClass: (id: ClassId) => void;
  unlockClass: (id: ClassId) => void;
  train: (id: ClassId, key: "vit" | "purse" | "temper" | "edge") => void;
  master: (cardId: string) => void;
  begin: (id: ClassId, acts?: number) => void;
  beginRaid: (id: ClassId, raidId: string) => void;
  setTrophy: (id: string | null) => void;
  openNode: (id: string) => void;
  clickCard: (uid: string) => void;
  clickFoe: (uid: string) => void;
  clickPotion: (index: number) => void;
  finishTurn: () => void;
  stepEnemy: () => void;
  resolveCombat: () => void;
  chooseReward: (id: string | null) => void;
  purchaseCard: (uid: string) => void;
  purchaseRelic: (id: string) => void;
  purchasePotion: (id: string) => void;
  askRemove: () => void;
  confirmRemove: (uid: string) => void;
  exitPlace: () => void;
  doCamp: (action: "heal" | "armor" | "upgrade", relicId?: string) => void;
  craft: (id: string) => void;
  upgradeInCamp: (uid: string) => void;
  pickEvent: (index: number) => void;
  backEvent: () => void;
  pickEventCard: (uid: string) => void;
  clearAim: () => void;
  setModal: (modal: Modal) => void;
  abandon: () => void;
  toLobby: () => void;
};

function readSave(): { meta: Meta; run: Run | null } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as { meta?: Meta; run?: Run | null };
    if (!data.meta || data.meta.v !== 1 || !data.meta.ranks) return null;
    const base = emptyMeta();
    return { meta: { ...base, ...data.meta, ranks: { ...base.ranks, ...data.meta.ranks } }, run: data.run ?? null };
  } catch {
    return null;
  }
}

function writeSave(meta: Meta, run: Run | null) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify({ meta, run }));
}

export const useGame = create<State>((set, get) => {
  const commit = (meta: Meta, run: Run | null, toast = "", aim: Aim = null) => {
    setSound(meta.sound);
    writeSave(meta, run);
    set({ meta, run, toast, aim, shopRemove: false });
  };
  const note = (toast: string) => set({ toast });

  return {
    meta: emptyMeta(),
    run: null,
    aim: null,
    toast: "",
    modal: null,
    shopRemove: false,
    hydrate: () => {
      const saved = readSave();
      if (!saved) return;
      setSound(saved.meta.sound);
      set({ meta: saved.meta, run: saved.run });
    },
    dismissHelp: () => {
      const meta = { ...get().meta, helpSeen: true };
      commit(meta, get().run);
    },
    toggleSound: () => {
      const meta = { ...get().meta, sound: !get().meta.sound };
      setSound(meta.sound);
      commit(meta, get().run, meta.sound ? "Звук включён" : "Звук выключен");
    },
    selectClass: (id) => commit({ ...get().meta, selected: id }, get().run),
    unlockClass: (id) => {
      const meta = get().meta;
      const klass = CLASS[id];
      if (meta.unlocked.includes(id)) return;
      if (meta.gold < klass.unlock) return note("Не хватает золота лавки.");
      commit(
        { ...meta, gold: meta.gold - klass.unlock, unlocked: [...meta.unlocked, id], selected: id },
        get().run,
        `${klass.name} открыт.`,
      );
      sfx("win");
    },
    train: (id, key) => {
      const meta = get().meta;
      if (!meta.unlocked.includes(id)) return note("Сначала откройте героя.");
      const rank = meta.ranks[id][key];
      const costs = RANK_COST[key];
      if (rank >= costs.length) return note("Дальше не прокачать.");
      const price = costs[rank]!;
      if (meta.gold < price) return note("Не хватает золота лавки.");
      const ranks = { ...meta.ranks, [id]: { ...meta.ranks[id], [key]: rank + 1 } };
      commit({ ...meta, gold: meta.gold - price, ranks }, get().run, "Прокачка закреплена.");
      sfx("ui");
    },
    master: (cardId) => {
      const meta = get().meta;
      if (meta.mastery[cardId]) return;
      const def = CARD[cardId];
      if (!def || def.type === "curse") return;
      const price = MASTERY_COST[def.rarity];
      if (meta.gold < price) return note("Не хватает золота лавки.");
      commit(
        { ...meta, gold: meta.gold - price, mastery: { ...meta.mastery, [cardId]: true } },
        get().run,
        `${def.name} освоена: новые копии приходят улучшенными.`,
      );
      sfx("ui");
    },
    begin: (id, acts = 3) => {
      const meta = get().meta;
      if (!meta.unlocked.includes(id)) return note("Герой ещё закрыт.");
      const lvl = levelInfo(meta.xp ?? 0).level;
      if (acts > 5 && lvl < 7) return note("Эпический поход открывается на 7 уровне аккаунта.");
      if (acts > 3 && lvl < 4) return note("Дальний поход открывается на 4 уровне аккаунта.");
      const run = startRun(meta, id, acts > 5 ? 7 : acts > 3 ? 5 : 3);
      commit(meta, run, "Поход начался.");
      sfx("ui");
    },
    beginRaid: (id, raidId) => {
      const meta = get().meta;
      const raid = RAIDS.find((r) => r.id === raidId);
      if (!raid) return;
      if (!meta.unlocked.includes(id)) return note("Герой ещё закрыт.");
      if (levelInfo(meta.xp ?? 0).level < raid.unlock) return note(`Рейд открывается на ${raid.unlock} уровне аккаунта.`);
      commit(meta, startRaid(meta, id, raidId), `Рейд: ${raid.name}`);
      sfx("ui");
    },
    setTrophy: (id) => {
      const meta = get().meta;
      if (id && !(meta.trophies ?? []).includes(id)) return;
      commit({ ...meta, trophy: id }, get().run, id ? "Трофей будет в каждом походе." : "Трофей снят.");
      sfx("ui");
    },
    openNode: (id) => {
      const run = get().run;
      if (!run) return;
      const res = enterNode(get().meta, run, id);
      if (res.error) return note(res.error);
      commit(get().meta, res.run);
      if (res.run.phase === "combat") sfx("ui");
    },
    clickCard: (uidCard) => {
      const run = get().run;
      if (!run) return;
      const res = playCard(run, uidCard, null);
      if (res.needTarget) {
        set({ aim: { kind: "card", uid: uidCard }, toast: "Выберите врага." });
        return;
      }
      if (res.error) return note(res.error);
      commit(get().meta, res.run);
      sfx("play");
    },
    clickFoe: (uidFoe) => {
      const { aim, run } = get();
      if (!run || !aim) return;
      if (aim.kind === "card") {
        const res = playCard(run, aim.uid, uidFoe);
        if (res.error) return note(res.error);
        commit(get().meta, res.run);
        sfx("play");
        return;
      }
      const res = usePotion(run, aim.index, uidFoe);
      if (res.error) return note(res.error);
      commit(get().meta, res.run);
      sfx("heal");
    },
    clickPotion: (index) => {
      const run = get().run;
      if (!run) return;
      const res = usePotion(run, index, null);
      if (res.needTarget) {
        set({ aim: { kind: "potion", index }, toast: "Выберите, кого отравить." });
        return;
      }
      if (res.error) return note(res.error);
      commit(get().meta, res.run, "Зелье выпито.");
      sfx("heal");
    },
    finishTurn: () => {
      const run = get().run;
      if (!run) return;
      commit(get().meta, endTurn(run));
      sfx("ui");
    },
    stepEnemy: () => {
      const run = get().run;
      if (!run?.combat || run.combat.phase !== "enemy") return;
      const next = enemyStep(run);
      writeSave(get().meta, next);
      set({ run: next, aim: null });
      sfx("hit");
    },
    resolveCombat: () => {
      const { meta, run } = get();
      if (!run?.combat) return;
      if (run.combat.phase !== "win" && run.combat.phase !== "lose") return;
      const done = conclude(meta, run);
      commit(done.meta, done.run, done.run.victory ? "Корона молчит. Поход завершён." : "");
      sfx(done.run.victory ? "win" : run.combat.phase === "lose" ? "lose" : "win");
    },
    chooseReward: (id) => {
      const { meta, run } = get();
      if (!run) return;
      commit(meta, takeReward(meta, run, id), id ? "Карта в колоде." : "Вы идёте дальше.");
      sfx("ui");
    },
    purchaseCard: (uidCard) => {
      const { meta, run } = get();
      if (!run) return;
      const res = buyCard(meta, run, uidCard);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, "Карта куплена.");
      sfx("ui");
    },
    purchaseRelic: (id) => {
      const { meta, run } = get();
      if (!run) return;
      const res = buyRelic(run, id);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, "Артефакт ваш.");
      sfx("ui");
    },
    purchasePotion: (id) => {
      const { meta, run } = get();
      if (!run) return;
      const res = buyPotion(run, id);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, "Зелье на поясе.");
      sfx("ui");
    },
    askRemove: () => set({ shopRemove: true, toast: "Выберите карту, которую выбросить." }),
    confirmRemove: (uidCard) => {
      const { meta, run } = get();
      if (!run) return;
      const res = removeForGold(run, uidCard);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, "Карта выброшена.");
    },
    exitPlace: () => {
      const { meta, run } = get();
      if (!run) return;
      commit(meta, leavePlace(run));
    },
    doCamp: (action) => {
      const { meta, run } = get();
      if (!run) return;
      const res = action === "heal" ? campHeal(run) : campArmor(run);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, res.error ?? "Готово.");
      sfx("heal");
    },
    craft: (id) => {
      const { meta, run } = get();
      if (!run) return;
      const res = campCraft(run, id);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, res.error ?? "Артефакт собран.");
      sfx("ui");
    },
    upgradeInCamp: (uidCard) => {
      const { meta, run } = get();
      if (!run) return;
      const res = upgradeCard(run, uidCard, "camp");
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, res.error ?? "Карта улучшена.");
      sfx("ui");
    },
    pickEvent: (index) => {
      const { meta, run } = get();
      if (!run) return;
      const res = eventChoose(meta, run, index);
      if (res.dead && res.run.phase === "over") {
        const done = bankRun(meta, res.run);
        commit(done.meta, done.run, res.error ?? "Поход оборвался.");
        sfx("lose");
        return;
      }
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, res.error ?? "");
      sfx("ui");
    },
    backEvent: () => {
      const { meta, run } = get();
      if (!run) return;
      commit(meta, eventBack(run));
    },
    pickEventCard: (uidCard) => {
      const { meta, run } = get();
      if (!run) return;
      const res = eventPick(meta, run, uidCard);
      if (res.run === run) return note(res.error ?? "Не вышло.");
      commit(meta, res.run, res.error ?? "Готово.");
    },
    clearAim: () => set({ aim: null, toast: "" }),
    setModal: (modal) => set({ modal }),
    abandon: () => {
      const { meta, run } = get();
      if (!run || run.banked) return;
      const done = bankRun(meta, { ...run, victory: false });
      commit(done.meta, done.run, "Вы отступили. Добыча в лавке.");
      sfx("lose");
    },
    toLobby: () => {
      const meta = get().meta;
      writeSave(meta, null);
      set({ meta, run: null, aim: null, modal: null, toast: "", shopRemove: false });
    },
  };
});
