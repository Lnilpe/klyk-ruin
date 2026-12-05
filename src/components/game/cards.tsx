import type { CSSProperties } from "react";
import {
  Atom,
  Axe,
  Biohazard,
  Bomb,
  Brain,
  Castle,
  CloudFog,
  CloudLightning,
  Crosshair,
  Crown,
  Droplet,
  Droplets,
  Eye,
  Feather,
  Flame,
  Footprints,
  Gem,
  Ghost,
  Hammer,
  HeartPulse,
  Moon,
  Mountain,
  Orbit,
  Radiation,
  Scissors,
  Shield,
  ShieldPlus,
  Skull,
  Sparkles,
  Sun,
  Swords,
  Sword,
  Syringe,
  Target,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CARD, TYPE_LABEL } from "@/game/data";
import { CARD_ART } from "./art";
import { cardCost, cardText } from "@/game/logic";
import type { CardInst } from "@/game/types";

const ART: Record<string, LucideIcon> = {
  g_strike: Sword,
  g_defend: Shield,
  g_bash: ShieldPlus,
  g_oath: Gem,
  g_rush: Mountain,
  g_wall: Castle,
  g_taunt: Target,
  g_bastion: Crown,
  g_crush: Hammer,
  g_ram: Swords,
  g_wind: Wind,
  g_counter: Axe,

  b_strike: Sword,
  b_defend: Feather,
  b_twin: Swords,
  b_lunge: Crosshair,
  b_whirl: Orbit,
  b_bleed: Droplet,
  b_execute: Skull,
  b_rage: Flame,
  b_cleave: Scissors,
  b_dodge: Footprints,
  b_trance: Brain,
  b_edge: Zap,

  s_strike: Sword,
  s_defend: Moon,
  s_dagger: Syringe,
  s_smoke: CloudFog,
  s_cloud: Biohazard,
  s_back: Target,
  s_hemo: Droplets,
  s_fade: Ghost,
  s_stealth: Eye,
  s_double: Radiation,
  s_step: Footprints,
  s_night: Skull,

  m_spark: Zap,
  m_ward: Shield,
  m_orb: Flame,
  m_channel: Atom,
  m_chain: CloudLightning,
  m_flash: Sparkles,
  m_med: Brain,
  m_rune: Gem,
  m_burn: Sun,
  m_over: Bomb,
  m_shield: ShieldPlus,
  m_storm: Wind,

  p_strike: Sun,
  p_defend: Shield,
  p_smite: Sword,
  p_prayer: HeartPulse,
  p_vow: Gem,
  p_flame: Flame,
  p_hymn: Feather,
  p_judge: Hammer,
  p_holy: Crown,
  p_dawn: Sparkles,
  p_mend: HeartPulse,
  p_dome: Castle,

  h_strike: Crosshair,
  h_defend: Wind,
  h_mark: Target,
  h_volley: Swords,
  h_snare: Footprints,
  h_trap: Biohazard,
  h_rain: CloudLightning,
  h_hunt: Eye,
  h_eye: Eye,
  h_kill: Skull,
  h_roll: Footprints,
  h_smoke: CloudFog,

  k_strike: Hammer,
  k_defend: Shield,
  k_palm: Swords,
  k_flow: Wind,
  k_breath: Brain,
  k_inner: HeartPulse,
  k_whirl: Orbit,
  k_focus: Eye,
  k_iron: ShieldPlus,
  k_dragon: Flame,
  k_zen: Sparkles,
  k_thousand: Zap,

  n_strike: Skull,
  n_defend: Moon,
  n_curse: Ghost,
  n_drain: Droplet,
  n_bonewall: Castle,
  n_dash: Axe,
  n_plague: Biohazard,
  n_pact: Radiation,
  n_harvest: Scissors,
  n_rot: Droplets,
  n_lich: Crown,
  n_wave: Atom,

  c_insight: Eye,
  c_flex: Feather,
  c_panic: Bomb,
  c_breath: HeartPulse,
  c_precise: Target,
  x_doubt: Ghost,
};

const TYPE_ART: Record<string, LucideIcon> = {
  attack: Sword,
  skill: Shield,
  power: Sparkles,
  curse: Skull,
};

export function CardFace({
  inst,
  disabled,
  selected,
  onClick,
  quiet,
  style,
  className: extra,
}: {
  inst: CardInst;
  disabled?: boolean;
  selected?: boolean;
  onClick?: () => void;
  quiet?: boolean;
  style?: CSSProperties;
  className?: string;
}) {
  const def = CARD[inst.id];
  if (!def) return null;
  const Art = ART[def.id] ?? TYPE_ART[def.type] ?? Sword;
  const className = `card${selected ? " is-selected" : ""}${disabled ? " is-disabled" : ""}${quiet ? " is-quiet" : ""}${extra ? ` ${extra}` : ""}`;
  const body = (
    <span className="card-in">
      <span className="cost">{def.type === "curse" ? "—" : cardCost(inst)}</span>
      <span className="card-name">
        {def.name}
        {inst.upgraded ? "+" : ""}
      </span>
      <span className={`card-art${CARD_ART.has(def.id) ? " has-img" : ""}`} aria-hidden>
        {CARD_ART.has(def.id) ? <img src={`/art/cards/${def.id}.webp`} alt="" draggable={false} /> : <Art strokeWidth={1.6} />}
      </span>
      <span className="card-type">{TYPE_LABEL[def.type]}</span>
      <span className="rules">{cardText(inst)}</span>
    </span>
  );
  if (!onClick) {
    return (
      <div className={className} data-type={def.type} data-rarity={def.rarity} data-class={def.classId} style={style}>
        {body}
      </div>
    );
  }
  return (
    <button
      type="button"
      className={className}
      data-type={def.type}
      data-rarity={def.rarity}
      data-class={def.classId}
      style={style}
      onClick={onClick}
      disabled={disabled}
    >
      {body}
    </button>
  );
}
