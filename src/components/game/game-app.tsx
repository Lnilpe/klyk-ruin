import { useEffect, useState, type CSSProperties } from "react";
import {
  Archive,
  Backpack,
  BookOpen,
  Coins,
  Crown,
  Flame,
  FlaskConical,
  Gem,
  Heart,
  Layers,
  Maximize,
  Minimize,
  ScrollText,
  Shield,
  Skull,
  Store,
  Swords,
  Undo2,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { CardFace } from "@/components/game/cards";
import { Figure, Scene } from "@/components/game/figures";
import {
  ACTS,
  CARD,
  CARDS,
  CLASS,
  CLASSES,
  ENCOUNTERS,
  EVENT,
  FOE,
  MASTERY_COST,
  POTION,
  RANK_BLURB,
  RANK_COST,
  RELIC,
  TYPE_LABEL,
} from "@/game/data";
import { ACHIEVEMENTS, LEVEL_PERKS, MAX_LEVEL, RAIDS, levelInfo } from "@/game/extra";
import { actName, cardCost, eventChoices, intentView, reachableIds } from "@/game/logic";
import { useGame } from "@/game/store";
import type { Actor, CardInst, ClassId, Foe, Intent, MapNode, NodeType, Run } from "@/game/types";
import { FOE_ART } from "@/components/game/art";

const NODE_LABEL: Record<NodeType, string> = {
  combat: "Бой",
  elite: "Элита",
  shop: "Лавка",
  camp: "Лагерь",
  event: "Событие",
  boss: "Босс",
};

export function GameApp() {
  const hydrate = useGame((s) => s.hydrate);
  const run = useGame((s) => s.run);
  const toast = useGame((s) => s.toast);
  const phase = run?.combat?.phase;
  const ptr = run?.combat?.enemyPtr;
  const turn = run?.combat?.turn;
  const [portrait, setPortrait] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Игра всегда горизонтальная: если экран стоит вертикально, поворачиваем её саму.
  useEffect(() => {
    const check = () => setPortrait(window.innerHeight > window.innerWidth * 1.05 && window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => useGame.setState({ toast: "" }), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const st = useGame.getState();
      if (e.key === "Escape") st.clearAim();
      const combat = st.run?.combat;
      if (!combat || combat.phase !== "player") return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        st.finishTurn();
      }
      const n = Number(e.key);
      if (n >= 1 && n <= 9) {
        const card = combat.hand[n - 1];
        if (card) st.clickCard(card.uid);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (run?.phase !== "combat" || phase !== "enemy") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => useGame.getState().stepEnemy(), reduce ? 140 : 640);
    return () => window.clearTimeout(t);
  }, [run?.phase, phase, ptr, turn]);

  useEffect(() => {
    if (run?.phase !== "combat") return;
    if (phase !== "win" && phase !== "lose") return;
    const t = window.setTimeout(() => useGame.getState().resolveCombat(), 680);
    return () => window.clearTimeout(t);
  }, [run?.phase, phase, turn]);

  return (
    <div className={`app${portrait ? " force-land" : ""}`}>
      {!run && <Lobby />}
      {run?.phase === "map" && <MapScreen run={run} />}
      {run?.phase === "combat" && run.combat && <CombatScreen run={run} />}
      {run?.phase === "reward" && <RewardScreen run={run} />}
      {run?.phase === "shop" && <ShopScreen run={run} />}
      {run?.phase === "camp" && <CampScreen run={run} />}
      {run?.phase === "event" && <EventScreen run={run} />}
      {run?.phase === "over" && <OverScreen run={run} />}
      <ModalLayer run={run} />
      {toast && <p className="toast">{toast}</p>}
    </div>
  );
}

function Lobby() {
  const meta = useGame((s) => s.meta);
  const [tab, setTab] = useState<"train" | "cards" | "account" | "raids" | "codex">("train");
  const [acts, setActs] = useState(3);
  const level = levelInfo(meta.xp ?? 0).level;
  const klass = CLASS[meta.selected];
  const locked = !meta.unlocked.includes(meta.selected);
  return (
    <div className="lobby">
      <header className="topbar">
        <div className="brand">
          <Fang />
          <div>
            <h1>Клык Руин</h1>
            <p>Горизонтальный поход. Колода, семь локаций, рейды и корона.</p>
          </div>
        </div>
        <div className="top-actions">
          <LevelChip />
          <span className="gold">
            <Coins size={16} /> Лавка {meta.gold}
          </span>
          <button type="button" className="btn ghost" onClick={() => useGame.getState().setModal({ kind: "glossary" })}>
            <BookOpen size={16} /> Правила
          </button>
          <FullscreenButton />
          <SoundButton />
        </div>
      </header>
      {!meta.helpSeen && (
        <div className="coach">
          <p>Выберите героя и начните поход. Золото добычи остаётся в лавке — им открывают героев, прокачку и карты.</p>
          <button type="button" className="btn" onClick={() => useGame.getState().dismissHelp()}>
            Понятно
          </button>
        </div>
      )}
      <div className="lobby-grid">
        <section className="panel hero-pick">
          <div className="class-row">
            {CLASSES.map((c) => {
              const open = meta.unlocked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`class-chip${meta.selected === c.id ? " is-on" : ""}`}
                  onClick={() => useGame.getState().selectClass(c.id)}
                >
                  <Figure id={c.id} />
                  <b>{c.name}</b>
                  <small>{open ? c.title : `${c.unlock} золота`}</small>
                </button>
              );
            })}
          </div>
          <div className="hero-detail">
            <Figure id={klass.id} />
            <div>
              <h2>
                {klass.name} · {klass.title}
              </h2>
              <p>{klass.blurb}</p>
              <ul className="statline">
                <li>
                  <Heart size={14} /> {klass.hp + meta.ranks[klass.id].vit * 8} здоровья
                </li>
                <li>
                  <Coins size={14} /> {42 + meta.ranks[klass.id].purse * 18} золота в походе
                </li>
                <li>
                  <Shield size={14} /> {meta.ranks[klass.id].temper * 5} блока в начале боя
                </li>
              </ul>
              {locked ? (
                <button type="button" className="btn primary" onClick={() => useGame.getState().unlockClass(klass.id)}>
                  Открыть за {klass.unlock}
                </button>
              ) : (
                <>
                  <div className="len-toggle" role="group" aria-label="Длина похода">
                    <button type="button" className={acts === 3 ? "is-on" : ""} onClick={() => setActs(3)}>
                      3 локации
                    </button>
                    <button
                      type="button"
                      className={acts === 5 ? "is-on" : ""}
                      disabled={level < 4}
                      onClick={() => setActs(5)}
                      title={level < 4 ? "Откроется на 4 уровне аккаунта" : "Пять локаций"}
                    >
                      {level < 4 ? "5 локаций · ур. 4" : "5 локаций"}
                    </button>
                    <button
                      type="button"
                      className={acts === 7 ? "is-on" : ""}
                      disabled={level < 7}
                      onClick={() => setActs(7)}
                      title={level < 7 ? "Откроется на 7 уровне аккаунта" : "Семь локаций"}
                    >
                      {level < 7 ? "7 локаций · ур. 7" : "7 локаций"}
                    </button>
                  </div>
                  <button type="button" className="btn primary" onClick={() => useGame.getState().begin(klass.id, acts)}>
                    Начать поход
                  </button>
                </>
              )}
              <p className="muted tiny">
                Побед {meta.wins} · походов {meta.runs} · {bestLabel(meta.best)}
              </p>
            </div>
          </div>
        </section>
        <section className="panel shop-panel">
          <div className="tabs">
            <button type="button" className={tab === "train" ? "is-on" : ""} onClick={() => setTab("train")}>
              Прокачка
            </button>
            <button type="button" className={tab === "cards" ? "is-on" : ""} onClick={() => setTab("cards")}>
              Карты
            </button>
            <button type="button" className={tab === "account" ? "is-on" : ""} onClick={() => setTab("account")}>
              Аккаунт
            </button>
            <button type="button" className={tab === "raids" ? "is-on" : ""} onClick={() => setTab("raids")}>
              Рейды
            </button>
            <button type="button" className={tab === "codex" ? "is-on" : ""} onClick={() => setTab("codex")}>
              Бестиарий
            </button>
          </div>
          {locked && (tab === "train" || tab === "cards") && <p className="muted">Сначала откройте героя — лавка точит только своих.</p>}
          {!locked && tab === "train" && <Train id={klass.id} />}
          {!locked && tab === "cards" && <CardShop id={klass.id} />}
          {tab === "account" && <AccountPanel />}
          {tab === "raids" && <RaidPanel />}
          {tab === "codex" && <CodexPanel />}
        </section>
      </div>
    </div>
  );
}

function LevelChip() {
  const meta = useGame((s) => s.meta);
  const info = levelInfo(meta.xp ?? 0);
  const pct = info.need ? Math.round((info.into / info.need) * 100) : 100;
  return (
    <span className="level-chip" title={info.need ? `${info.into}/${info.need} опыта до следующего уровня` : "Максимальный уровень"}>
      <b>Ур. {info.level}</b>
      <span className="xpbar">
        <i style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}

function AccountPanel() {
  const meta = useGame((s) => s.meta);
  const info = levelInfo(meta.xp ?? 0);
  const pct = info.need ? Math.round((info.into / info.need) * 100) : 100;
  const trophies = meta.trophies ?? [];
  return (
    <div className="account">
      <div className="acc-head">
        <b>Уровень аккаунта {info.level}</b>
        <span>{info.level >= MAX_LEVEL ? "максимум" : `${info.into}/${info.need} опыта`}</span>
      </div>
      <span className="xpbar big">
        <i style={{ width: `${pct}%` }} />
      </span>
      <p className="muted tiny">
        Опыт даёт каждый поход и рейд: за бои, стоянки и победы. Новый уровень приносит золото лавки и постоянный бонус.
      </p>
      <ul className="perks">
        {LEVEL_PERKS.map((p, i) => (
          <li key={`${p.level}-${i}`} className={info.level >= p.level ? "is-on" : ""}>
            <b>Ур. {p.level}</b> {p.text}
          </li>
        ))}
      </ul>
      <div className="achs">
        <h3>
          Достижения {(meta.ach ?? []).length}/{ACHIEVEMENTS.length}
        </h3>
        {ACHIEVEMENTS.map((a) => {
          const done = (meta.ach ?? []).includes(a.id);
          return (
            <p key={a.id} className={done ? "is-on" : ""}>
              <b>{done ? "✓ " : ""}{a.name}</b> · {a.text} <em>+{a.xp} опыта</em>
            </p>
          );
        })}
      </div>
      {trophies.length > 0 && (
        <div className="trophies">
          <h3>Трофеи рейдов</h3>
          <p className="muted tiny">Выбранный трофей кладётся в рюкзак в начале каждого похода.</p>
          {trophies.map((id) => (
            <article key={id}>
              <div>
                <b>{RELIC[id]?.name ?? id}</b>
                <p className="tiny">{RELIC[id]?.desc}</p>
              </div>
              <button type="button" className="btn" onClick={() => useGame.getState().setTrophy(meta.trophy === id ? null : id)}>
                {meta.trophy === id ? "Снять" : "Взять в поход"}
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function RaidPanel() {
  const meta = useGame((s) => s.meta);
  const level = levelInfo(meta.xp ?? 0).level;
  const open = meta.unlocked.includes(meta.selected);
  return (
    <div className="raids">
      {RAIDS.map((r) => {
        const done = meta.raids?.[r.id] ?? 0;
        const unlocked = level >= r.unlock;
        return (
          <article key={r.id} className={`raid${unlocked ? "" : " is-locked"}`}>
            <h3>{r.name}</h3>
            <p>{r.blurb}</p>
            <p className="muted tiny">
              Первое прохождение: {r.gold} золота и {r.xp} опыта, потом вдвое меньше. Трофей: {RELIC[r.trophy]?.name}. Пройден раз: {done}.
            </p>
            <button
              type="button"
              className="btn"
              disabled={!unlocked || !open}
              onClick={() => useGame.getState().beginRaid(meta.selected, r.id)}
            >
              {!unlocked ? `С ${r.unlock} уровня` : `Выйти на рейд · ${CLASS[meta.selected].name}`}
            </button>
          </article>
        );
      })}
      <p className="muted tiny">
        В рейд герой идёт с усиленной колодой (+5 карт), +20 здоровья и двумя зельями. Между боями привал, в конце босс.
      </p>
    </div>
  );
}

function intentText(i: Intent): string {
  const hits = (h?: number) => (h ? `×${h}` : "");
  const deb = (x: { weak?: number; vuln?: number; poison?: number }) =>
    [x.weak ? `слабость ${x.weak}` : "", x.vuln ? `уязвимость ${x.vuln}` : "", x.poison ? `яд ${x.poison}` : ""].filter(Boolean).join(", ");
  switch (i.k) {
    case "atk":
      return `удар ${i.dmg}${hits(i.hits)}`;
    case "blk":
      return `блок ${i.n}`;
    case "atkblk":
      return `удар ${i.dmg}${hits(i.hits)} + блок ${i.blk}`;
    case "buff":
      return `усиление${i.str ? ` (+${i.str} силы)` : ""}${i.blk ? ` (блок ${i.blk})` : ""}`;
    case "deb":
      return deb(i);
    case "atkdeb":
      return `удар ${i.dmg}${hits(i.hits)} + ${deb(i)}`;
  }
}

function CodexPanel() {
  return (
    <div className="codex">
      <p className="muted tiny">Все, кого можно встретить в походах и рейдах. Ходы враг повторяет по кругу.</p>
      {ACTS.map((a) => {
        const encs = ENCOUNTERS.filter((e) => e.act === a.id && !e.id.startsWith("r"));
        const ids = [...new Set(encs.flatMap((e) => e.foes))];
        return (
          <section key={a.id}>
            <h3>
              Акт {a.id}. {a.name}
            </h3>
            {ids.map((id) => {
              const f = FOE[id];
              if (!f) return null;
              const tier = encs.find((e) => e.foes.includes(id))?.tier;
              const art = FOE_ART[id];
              return (
                <article key={id} className="codex-row">
                  <span className="codex-pic">
                    {art ? <img src={art.src} alt="" style={art.filter ? { filter: art.filter } : undefined} /> : <Figure id={id} />}
                  </span>
                  <div>
                    <b>{f.name}</b>
                    <small>
                      {tier === "boss" ? "босс" : tier === "elite" ? "элита" : "моб"} · {f.hp} здоровья
                    </small>
                    <p className="tiny">{f.pattern.map(intentText).join(" → ")}</p>
                  </div>
                </article>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

function Train({ id }: { id: ClassId }) {
  const meta = useGame((s) => s.meta);
  const ranks = meta.ranks[id];
  const rows = [
    ["vit", "Жилы", ranks.vit],
    ["purse", "Кошель", ranks.purse],
    ["temper", "Закалка", ranks.temper],
    ["edge", "Чутьё", ranks.edge],
  ] as const;
  return (
    <div className="train">
      {rows.map(([key, label, rank]) => {
        const costs = RANK_COST[key];
        const maxed = rank >= costs.length;
        const price = costs[rank];
        return (
          <article key={key}>
            <h3>
              {label} · {rank}/{costs.length}
            </h3>
            <p>{RANK_BLURB[key]}</p>
            <button type="button" className="btn" disabled={maxed} onClick={() => useGame.getState().train(id, key)}>
              {maxed ? "Потолок" : `Купить за ${price}`}
            </button>
          </article>
        );
      })}
    </div>
  );
}

function CardShop({ id }: { id: ClassId }) {
  const mastery = useGame((s) => s.meta.mastery);
  const list = CARDS.filter((c) => (c.classId === id || c.classId === "any") && c.type !== "curse");
  return (
    <div className="master-list">
      <p className="muted tiny">Освоенная карта приходит улучшенной — и в стартовую колоду, и из наград.</p>
      {list.map((c) => (
        <button
          key={c.id}
          type="button"
          className="master-row"
          disabled={!!mastery[c.id]}
          onClick={() => useGame.getState().master(c.id)}
        >
          <span>
            {c.name} · {TYPE_LABEL[c.type]}
          </span>
          <small>{mastery[c.id] ? "Освоено" : `${MASTERY_COST[c.rarity]} золота`}</small>
        </button>
      ))}
    </div>
  );
}

function MapScreen({ run }: { run: Run }) {
  const open = new Set(reachableIds(run));
  const act = ACTS[run.act - 1] ?? ACTS[0];
  return (
    <div className="map-screen">
      <header className="topbar">
        <div>
          <h1>{run.mode === "raid" ? (RAIDS.find((r) => r.id === run.raidId)?.name ?? "Рейд") : act.name}</h1>
          <p>
            {run.mode === "raid"
              ? "Рейд · без лавки, зато с привалом. Босс в конце."
              : `Акт ${run.act} из ${run.acts ?? 3} · ${act.blurb}`}
          </p>
        </div>
        <RunPills run={run} />
      </header>
      <div className="map-board">
        <Scene act={run.act} />
        <div className="map-stage">
          <svg className="map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {run.map.nodes.flatMap((n) =>
              n.next.map((id) => {
                const b = run.map.nodes.find((x) => x.id === id);
                if (!b) return null;
                return <line key={`${n.id}-${id}`} x1={nx(n)} y1={ny(n)} x2={nx(b)} y2={ny(b)} />;
              }),
            )}
          </svg>
          {run.map.nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`node t-${n.type}${open.has(n.id) ? " is-open" : ""}${n.cleared ? " is-done" : ""}${run.nodeId === n.id ? " is-here" : ""}`}
              style={{ left: `${nx(n)}%`, top: `${ny(n)}%` }}
              disabled={!open.has(n.id)}
              onClick={() => useGame.getState().openNode(n.id)}
            >
              <NodeIcon type={n.type} />
              <span>{NODE_LABEL[n.type]}</span>
            </button>
          ))}
        </div>
      </div>
      <footer className="map-foot">
        <p className="muted tiny">Идите вправо. Светящиеся стоянки доступны. Лавки, лагеря и события выпадают на разных тропах.</p>
        <button type="button" className="btn ghost" onClick={() => useGame.getState().setModal({ kind: "abandon" })}>
          Отступить
        </button>
      </footer>
    </div>
  );
}

function CombatScreen({ run }: { run: Run }) {
  const combat = run.combat!;
  const aim = useGame((s) => s.aim);
  const last = combat.fx[combat.fx.length - 1];
  const flash = last && last.anchor === "player" && (last.tone === "dmg" || last.tone === "poison");
  const p = combat.player;
  const n = combat.hand.length;
  const yourTurn = combat.phase === "player";
  return (
    <div className="combat">
      <header className="hud">
        <div className="hud-left">
          <span className="hud-class" title={CLASS[run.classId].name}>
            <Figure id={run.classId} />
          </span>
          <span className="hud-hp">
            <Heart size={16} fill="currentColor" /> {p.hp}/{p.maxHp}
          </span>
          <span className="hud-gold">
            <Coins size={15} /> {run.gold}
          </span>
          <div className="hud-potions" aria-label="Зелья">
            {run.potions.map((id, i) => (
              <button
                key={i}
                type="button"
                className={`pot${id ? " is-full" : ""}${aim?.kind === "potion" && aim.index === i ? " is-aimed" : ""}`}
                data-potion={id ?? ""}
                title={id ? `${POTION[id]?.name}: ${POTION[id]?.desc}` : "Пустой слот"}
                disabled={!id || !yourTurn}
                onClick={() => id && useGame.getState().clickPotion(i)}
              >
                <FlaskConical size={16} />
              </button>
            ))}
          </div>
          <button type="button" className="hud-btn" onClick={() => useGame.getState().setModal({ kind: "relics" })} title="Артефакты">
            <Gem size={15} /> {run.relics.length}
          </button>
        </div>
        <div className="hud-mid">
          <b>{combat.encounterName}</b>
          <small>
            {actName(run.act)} · ход {combat.turn}
            {combat.phase === "enemy" ? " · ход врага" : ""}
          </small>
        </div>
        <div className="hud-right">
          <button
            type="button"
            className="hud-btn"
            onClick={() => useGame.getState().setModal({ kind: "pile", title: "Колода похода", cards: run.deck })}
            title="Колода похода"
          >
            <Backpack size={15} /> {run.deck.length}
          </button>
          <FullscreenButton />
          <SoundButton />
        </div>
      </header>

      <div className={`field${flash ? " is-hit" : ""}`}>
        <Scene act={run.act} />
        {flash && <div key={last.id} className="hitflash" />}
        <div className="fighters">
          <div className="hero-col">
            <Figure id={run.classId} />
            <Bar hp={p.hp} max={p.maxHp} kind="hp" block={p.block} />
            <StatusBlock str={p.str} dex={p.dex} weak={p.weak} vuln={p.vuln} poison={p.poison} />
          </div>
          <div className="foe-row">
            {combat.foes.map((foe) => (
              <FoeCard key={foe.uid} foe={foe} player={p} aimed={!!aim && foe.hp > 0} />
            ))}
          </div>
        </div>
        <p className="logline">{combat.log[combat.log.length - 1]}</p>
        {aim && <p className="aim-hint">Выберите цель</p>}
        <div className="floaters">
          {combat.fx.slice(-5).map((fx) => (
            <span key={fx.id} className={`floater tone-${fx.tone} ${fx.anchor === "player" ? "at-hero" : "at-foe"}`}>
              {fx.text}
            </span>
          ))}
        </div>
      </div>

      <div className="hand" style={{ "--n": n } as CSSProperties}>
        {combat.hand.map((inst, i) => {
          const def = CARD[inst.id];
          const cant = !def || def.type === "curse" || cardCost(inst) > p.energy || !yourTurn;
          return (
            <CardFace
              key={inst.uid}
              inst={inst}
              disabled={cant}
              selected={aim?.kind === "card" && aim.uid === inst.uid}
              style={{ "--i": i } as CSSProperties}
              onClick={() => useGame.getState().clickCard(inst.uid)}
            />
          );
        })}
      </div>

      <div className="energy" aria-label="Энергия">
        <b>
          {p.energy}/{p.maxEnergy}
        </b>
      </div>
      <button
        type="button"
        className="pile pile-draw"
        title="Колода добора"
        onClick={() => useGame.getState().setModal({ kind: "pile", title: "Колода добора", cards: combat.draw })}
      >
        <Layers size={20} />
        <i>{combat.draw.length}</i>
      </button>
      <button
        type="button"
        className="pile pile-discard"
        title="Сброс"
        onClick={() => useGame.getState().setModal({ kind: "pile", title: "Сброс", cards: combat.discard })}
      >
        <Archive size={20} />
        <i>{combat.discard.length}</i>
      </button>
      <button type="button" className="end-turn" disabled={!yourTurn} onClick={() => useGame.getState().finishTurn()}>
        Конец хода {combat.turn}
      </button>
    </div>
  );
}

function FoeCard({ foe, player, aimed }: { foe: Foe; player: Actor; aimed: boolean }) {
  const view = intentView(foe, player);
  return (
    <button
      type="button"
      className={`foe${foe.hp <= 0 ? " is-dead" : ""}${aimed ? " is-aimed" : ""}${foe.boss ? " is-boss" : ""}`}
      onClick={() => foe.hp > 0 && useGame.getState().clickFoe(foe.uid)}
      disabled={foe.hp <= 0}
    >
      <span className={`intent k-${view.kind}`}>
        {view.kind === "def" ? <Shield size={14} /> : view.kind === "buff" ? <Zap size={14} /> : <Swords size={14} />}
        {view.text}
      </span>
      <Figure id={foe.defId} flip />
      <b className="foe-name">{foe.name}</b>
      <Bar hp={foe.hp} max={foe.maxHp} kind="foe" block={foe.block} />
      <StatusBlock str={foe.str} dex={foe.dex} weak={foe.weak} vuln={foe.vuln} poison={foe.poison} />
    </button>
  );
}

function RewardScreen({ run }: { run: Run }) {
  const mastery = useGame((s) => s.meta.mastery);
  return (
    <div className="place">
      <header className="topbar">
        <div>
          <h1>Добыча</h1>
          <p>Возьмите одну карту или пройдите мимо. Золото уже в кошеле похода.</p>
        </div>
        <RunPills run={run} />
      </header>
      <div className="reward-row">
        {(run.reward ?? []).map((id) => (
          <CardFace
            key={id}
            inst={{ uid: id, id, upgraded: !!mastery[id] }}
            onClick={() => useGame.getState().chooseReward(id)}
          />
        ))}
      </div>
      <button type="button" className="btn" onClick={() => useGame.getState().chooseReward(null)}>
        Ничего не брать
      </button>
    </div>
  );
}

function ShopScreen({ run }: { run: Run }) {
  const node = run.map.nodes.find((n) => n.id === run.nodeId);
  const shop = node?.shop;
  const remove = useGame((s) => s.shopRemove);
  if (!shop) return null;
  return (
    <div className="place">
      <header className="topbar">
        <div>
          <h1>Случайная лавка</h1>
          <p>Карты, артефакты и зелья. Цены кусаются, как и положено в руинах.</p>
        </div>
        <RunPills run={run} />
      </header>
      <div className="shop-grid">
        <section>
          <h2>Карты</h2>
          <div className="reward-row">
            {shop.cards.map((c) => (
              <div key={c.uid} className={c.sold ? "sold" : ""}>
                <CardFace inst={{ uid: c.uid, id: c.id, upgraded: c.upgraded }} quiet />
                <button type="button" className="btn" disabled={c.sold} onClick={() => useGame.getState().purchaseCard(c.uid)}>
                  {c.sold ? "Куплено" : `${c.price} золота`}
                </button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Артефакты</h2>
          {shop.relics.map((r) => (
            <article key={r.id} className="offer">
              <div>
                <b>{RELIC[r.id]?.name}</b>
                <p>{RELIC[r.id]?.desc}</p>
              </div>
              <button type="button" className="btn" disabled={r.sold} onClick={() => useGame.getState().purchaseRelic(r.id)}>
                {r.sold ? "Ваше" : r.price}
              </button>
            </article>
          ))}
          <h2>Зелья</h2>
          {shop.potions.map((p) => (
            <article key={p.id} className="offer">
              <div>
                <b>{POTION[p.id]?.name}</b>
                <p>{POTION[p.id]?.desc}</p>
              </div>
              <button type="button" className="btn" disabled={p.sold} onClick={() => useGame.getState().purchasePotion(p.id)}>
                {p.sold ? "Куплено" : p.price}
              </button>
            </article>
          ))}
          <button type="button" className="btn" disabled={shop.removed} onClick={() => useGame.getState().askRemove()}>
            {shop.removed ? "Карту уже убрали" : `Выбросить карту за ${shop.removePrice}`}
          </button>
        </section>
      </div>
      {remove && (
        <Picker
          title="Какую карту выбросить?"
          cards={run.deck}
          onPick={(uid) => useGame.getState().confirmRemove(uid)}
          onBack={() => useGame.setState({ shopRemove: false })}
        />
      )}
      <button type="button" className="btn primary" onClick={() => useGame.getState().exitPlace()}>
        Уйти на тропу
      </button>
    </div>
  );
}

function CampScreen({ run }: { run: Run }) {
  const node = run.map.nodes.find((n) => n.id === run.nodeId);
  const used = node?.campUsed;
  const [pick, setPick] = useState(false);
  if (!used) return null;
  return (
    <div className="place">
      <header className="topbar">
        <div>
          <h1>Лагерь</h1>
          <p>Костёр на одной из троп. Каждое дело — один раз.</p>
        </div>
        <RunPills run={run} />
      </header>
      <div className="camp-grid">
        <article>
          <h2>Костёр</h2>
          <p>Восстановить около трети здоровья.</p>
          <button type="button" className="btn" disabled={used.heal} onClick={() => useGame.getState().doCamp("heal")}>
            {used.heal ? "Уже отдохнули" : "Греться"}
          </button>
        </article>
        <article>
          <h2>Закалка брони</h2>
          <p>В начале каждого следующего боя +6 блока. Сейчас {run.armor}. Потолок 18.</p>
          <button type="button" className="btn" disabled={used.armor || run.armor >= 18} onClick={() => useGame.getState().doCamp("armor")}>
            {used.armor ? "Уже закалено" : "Чинить доспех"}
          </button>
        </article>
        <article>
          <h2>Верстак</h2>
          <p>Собрать один артефакт из обломков.</p>
          <div className="offer-col">
            {(node?.campOffers ?? []).map((id) => (
              <button key={id} type="button" className="btn" disabled={used.craft} onClick={() => useGame.getState().craft(id)}>
                {RELIC[id]?.name ?? id}
              </button>
            ))}
            {(node?.campOffers ?? []).length === 0 && <p className="muted">Обломков не осталось.</p>}
          </div>
        </article>
        <article>
          <h2>Точило</h2>
          <p>Улучшить одну карту в колоде.</p>
          <button type="button" className="btn" disabled={used.upgrade} onClick={() => setPick(true)}>
            {used.upgrade ? "Камень истёрт" : "Выбрать карту"}
          </button>
        </article>
      </div>
      {pick && !used.upgrade && (
        <Picker
          title="Что улучшить?"
          cards={run.deck.filter((c) => !c.upgraded && CARD[c.id]?.type !== "curse")}
          onPick={(uid) => {
            useGame.getState().upgradeInCamp(uid);
            setPick(false);
          }}
          onBack={() => setPick(false)}
        />
      )}
      <button type="button" className="btn primary" onClick={() => useGame.getState().exitPlace()}>
        Свернуть лагерь
      </button>
    </div>
  );
}

function EventScreen({ run }: { run: Run }) {
  const ev = run.event ? EVENT[run.event.id] : undefined;
  if (!run.event || !ev) return null;
  const choices = eventChoices(run);
  const stage = run.event.stage;
  return (
    <div className="place">
      <header className="topbar">
        <div>
          <h1>{ev.title}</h1>
          <p>{ev.text}</p>
        </div>
        <RunPills run={run} />
      </header>
      {stage === "menu" && (
        <div className="choice-col">
          {choices.map((ch, i) => (
            <button key={ch.label} type="button" className="choice" disabled={ch.disabled} onClick={() => useGame.getState().pickEvent(i)}>
              <b>{ch.label}</b>
              <span>{ch.detail}</span>
            </button>
          ))}
        </div>
      )}
      {stage !== "menu" && (
        <Picker
          title={stage === "upgrade" ? "Что улучшить?" : stage === "remove" ? "Что выбросить?" : stage === "copy" ? "Что скопировать?" : "Что отдать?"}
          cards={
            stage === "upgrade"
              ? run.deck.filter((c) => !c.upgraded && CARD[c.id]?.type !== "curse")
              : run.deck
          }
          onPick={(uid) => useGame.getState().pickEventCard(uid)}
          onBack={() => useGame.getState().backEvent()}
        />
      )}
    </div>
  );
}

function OverScreen({ run }: { run: Run }) {
  const raid = run.mode === "raid" ? RAIDS.find((r) => r.id === run.raidId) : undefined;
  const g = run.gains;
  const total = run.acts ?? 3;
  return (
    <div className="place over">
      <Fang />
      <h1>{raid ? (run.victory ? "Рейд пройден" : "Рейд сорван") : run.victory ? "Корона треснула" : "Руины взяли своё"}</h1>
      <p>
        {raid
          ? run.victory
            ? `${raid.name}: босс повержен. Награда переходит в лавку.`
            : "Рейд не удался. За выигранные бои опыт всё равно идёт в зачёт."
          : run.victory
            ? `Локаций за спиной: ${total}. Добыча переходит в лавку.`
            : "Поход оборвался. Добытое золото всё равно остаётся в лавке — стартовое не считается."}
      </p>
      <ul className="statline">
        <li>Добыча в лавку: {run.loot}</li>
        <li>Боёв выиграно: {run.combatsWon}</li>
        {!raid && (
          <li>
            Дошли до: {actName(run.act)}, стоянок {run.nodesCleared}
          </li>
        )}
        <li>Карт в колоде: {run.deck.length}</li>
        {g && <li>Опыт аккаунта: +{g.xp}</li>}
        {g && g.gold > 0 && <li>Награда и уровни: +{g.gold} золота</li>}
        {g && g.levelsUp > 0 && <li>Новый уровень аккаунта: {g.level}</li>}
        {g?.trophy && <li>Трофей рейда: {RELIC[g.trophy]?.name}</li>}
        {(g?.achievements ?? []).map((id) => (
          <li key={id}>Достижение: {ACHIEVEMENTS.find((a) => a.id === id)?.name}</li>
        ))}
      </ul>
      <button type="button" className="btn primary" onClick={() => useGame.getState().toLobby()}>
        Вернуться в лавку
      </button>
    </div>
  );
}

function Picker({
  title,
  cards,
  onPick,
  onBack,
}: {
  title: string;
  cards: CardInst[];
  onPick: (uid: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="picker">
      <div className="picker-head">
        <h2>{title}</h2>
        <button type="button" className="btn ghost" onClick={onBack}>
          <Undo2 size={16} /> Назад
        </button>
      </div>
      <div className="reward-row wrap">
        {cards.map((c) => (
          <CardFace key={c.uid} inst={c} onClick={() => onPick(c.uid)} />
        ))}
        {cards.length === 0 && <p className="muted">Не из чего выбирать.</p>}
      </div>
    </div>
  );
}

function ModalLayer({ run }: { run: Run | null }) {
  const modal = useGame((s) => s.modal);
  if (!modal) return null;
  const close = () => useGame.getState().setModal(null);
  return (
    <div className="modal" role="dialog">
      <div className="modal-card">
        {modal.kind === "glossary" && (
          <>
            <h2>Как устроен поход</h2>
            <ul className="glossary">
              <li>Энергия тратится на карты и обновляется в начале вашего хода. Блок сгорает в начале хода.</li>
              <li>Сила увеличивает урон каждого удара. Ловкость увеличивает блок.</li>
              <li>Слабость: урон на 25% меньше. Уязвимость: получаемый урон на 50% больше.</li>
              <li>Отравление бьёт в начале хода и игнорирует блок, затем слабеет на 1.</li>
              <li>На карте три локации (после 4 уровня аккаунта — пять). В конце каждой — босс. Рейд — отдельное испытание с привалом. Элита сильнее обычных зверей.</li>
              <li>Лавки, лагеря и события стоят на случайных развилках. В лагере лечат, чинят броню, куют артефакт и улучшают карту.</li>
              <li>Золото добычи после похода уходит в лавку лобби. Им открывают героев, прокачку и мастерство карт.</li>
              <li>Клавиши 1–9 разыгрывают карты, пробел заканчивает ход.</li>
            </ul>
          </>
        )}
        {modal.kind === "relics" && (
          <>
            <h2>Артефакты</h2>
            {run && run.relics.length === 0 && <p className="muted">Пока пусто.</p>}
            <ul className="glossary">
              {run?.relics.map((id) => (
                <li key={id}>
                  <b>{RELIC[id]?.name}. </b>
                  {RELIC[id]?.desc}
                </li>
              ))}
            </ul>
          </>
        )}
        {modal.kind === "pile" && (
          <>
            <h2>
              {modal.title} · {modal.cards.length}
            </h2>
            <div className="reward-row wrap">
              {modal.cards.map((c) => (
                <CardFace key={c.uid + c.id} inst={c} quiet />
              ))}
              {modal.cards.length === 0 && <p className="muted">Пусто.</p>}
            </div>
          </>
        )}
        {modal.kind === "abandon" && (
          <>
            <h2>Отступить?</h2>
            <p>Добытое золото останется в лавке. Стартовое золото похода сгорит.</p>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                useGame.getState().abandon();
              }}
            >
              Отступить
            </button>
          </>
        )}
        <button type="button" className="btn" onClick={close}>
          Закрыть
        </button>
      </div>
    </div>
  );
}

function RunPills({ run }: { run: Run }) {
  return (
    <div className="top-actions">
      <span className="gold">
        <Heart size={14} /> {run.hp}/{run.maxHp}
      </span>
      <span className="gold">
        <Coins size={14} /> {run.gold}
      </span>
      <button type="button" className="btn ghost tiny-btn" onClick={() => useGame.getState().setModal({ kind: "pile", title: "Колода похода", cards: run.deck })}>
        <Backpack size={14} /> {run.deck.length}
      </button>
      <button type="button" className="btn ghost tiny-btn" onClick={() => useGame.getState().setModal({ kind: "relics" })}>
        Артефакты {run.relics.length}
      </button>
      <FullscreenButton />
    </div>
  );
}

function StatusBlock({
  str,
  dex,
  weak,
  vuln,
  poison,
}: {
  str: number;
  dex: number;
  weak: number;
  vuln: number;
  poison: number;
}) {
  const bits: { k: string; t: string }[] = [
    str > 0 ? { k: "str", t: `Сила ${str}` } : null,
    dex > 0 ? { k: "dex", t: `Ловк. ${dex}` } : null,
    weak > 0 ? { k: "weak", t: `Слаб. ${weak}` } : null,
    vuln > 0 ? { k: "vuln", t: `Уязв. ${vuln}` } : null,
    poison > 0 ? { k: "poison", t: `Яд ${poison}` } : null,
  ].filter((x): x is { k: string; t: string } => x !== null);
  if (!bits.length) return null;
  return (
    <span className="statuses">
      {bits.map((b) => (
        <i key={b.k} className={`chip c-${b.k}`}>
          {b.t}
        </i>
      ))}
    </span>
  );
}

function Bar({ hp, max, kind, block = 0 }: { hp: number; max: number; kind: "hp" | "foe"; block?: number }) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (hp / max) * 100));
  return (
    <span className={`bar-wrap${block > 0 ? " has-block" : ""}`}>
      {block > 0 && (
        <b className="shield-badge" title="Блок">
          <Shield size={20} fill="currentColor" />
          <em>{block}</em>
        </b>
      )}
      <span className={`bar ${kind}${block > 0 ? " blocked" : ""}`}>
        <i style={{ width: `${pct}%` }} />
        <em>
          {Math.max(0, hp)}/{max}
        </em>
      </span>
    </span>
  );
}

function FullscreenButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const toggle = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        const o = screen.orientation as unknown as { lock?: (o: string) => Promise<void> };
        await o.lock?.("landscape").catch(() => undefined);
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* полноэкранный режим недоступен — остаётся поворот средствами интерфейса */
    }
  };
  return (
    <button type="button" className="hud-btn" onClick={toggle} aria-label="Во весь экран" title="Во весь экран">
      {on ? <Minimize size={16} /> : <Maximize size={16} />}
    </button>
  );
}

function NodeIcon({ type }: { type: NodeType }) {
  if (type === "elite") return <Skull size={16} />;
  if (type === "boss") return <Crown size={16} />;
  if (type === "shop") return <Store size={16} />;
  if (type === "camp") return <Flame size={16} />;
  if (type === "event") return <ScrollText size={16} />;
  return <Swords size={16} />;
}

function SoundButton() {
  const on = useGame((s) => s.meta.sound);
  return (
    <button type="button" className="btn ghost tiny-btn" onClick={() => useGame.getState().toggleSound()} aria-label={on ? "Выключить звук" : "Включить звук"}>
      {on ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}

function Fang() {
  return (
    <svg className="fang" viewBox="0 0 48 48" aria-hidden>
      <path d="M10 8 L24 40 L28 28 L38 10 L26 16 Z" fill="currentColor" />
    </svg>
  );
}

function bestLabel(best: number) {
  if (!best) return "рекорда ещё нет";
  return `рекорд: акт ${Math.floor(best / 100)}, стоянок ${best % 100}`;
}

function nx(n: MapNode) {
  return ((n.col + 0.5) / 7) * 100;
}
function ny(n: MapNode) {
  return 20 + n.row * 28;
}
