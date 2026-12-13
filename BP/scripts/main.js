import { world, system, EquipmentSlot, EntityDamageCause } from "@minecraft/server";

const QKEY = "sc:quest";
const LINES = [
  "§bQuest 1/16§r  Collect §b8 Dust Grit§r from Dust Ore or small mobs.",
  "§bQuest 2/16§r  Craft a §bDust Gem§r (2x2 grit).",
  "§bQuest 3/16§r  Craft a full set of §bDust tools§r (sword, pickaxe, axe, shovel, hoe).",
  "§bQuest 4/16§r  Kill §b5§r hostile Stellar mobs. Wisps, crawlers, and bats count.",
  "§bQuest 5/16§r  Craft a §bShard Gem§r by surrounding dust gems with a gold ingot, or mine and craft grit.",
  "§bQuest 6/16§r  Place §b16§r Shard Bricks.",
  "§bQuest 7/16§r  Craft an §bAether Apple§r and eat one.",
  "§bQuest 8/16§r  Craft the §bArc Wand§r and hit a mob with its arc.",
  "§bQuest 9/16§r  Craft a §bCircuit Gem§r and a §bPhase Pickaxe§r.",
  "§bQuest 10/16§r  Kill a §bForge Sentinel§r or a §bScrap Golem§r.",
  "§bQuest 11/16§r  Craft §bHover Boots§r and wear them for a minute of travel.",
  "§bQuest 12/16§r  Build a lit node: place a §bSignal Pylon§r and §b8 Circuit Lamps§r.",
  "§bQuest 13/16§r  Craft a §bPrism§r tier gem and any Prism armor piece.",
  "§bQuest 14/16§r  Kill an §bOrbit Drone§r.",
  "§bQuest 15/16§r  Craft an §bOrbit Gem§r and the §bGrave Wand§r.",
  "§bQuest 16/16§r  Kill a §bCore Titan§r, then craft a §bTitan Gem§r.",
  "§aPre-release circuit online.§r Higher tiers still use simple models. Charms work while held in the off... while kept in inventory."
];

const KILL_ANY = "sc:ka";
const KILL_HEAVY = "sc:kh";
const KILL_DRONE = "sc:kd";
const KILL_TITAN = "sc:kt";
const BRICKS = "sc:br";
const LAMPS = "sc:lm";
const PYLON = "sc:py";
const ATE = "sc:ate";
const ARC = "sc:arc";
const HOVER_TICKS = "sc:ht";

const HEAVY = new Set(["sc:forge_sentinel", "sc:scrap_golem", "sc:node_guardian"]);

function qOf(p) {
  const v = p.getDynamicProperty(QKEY);
  return typeof v === "number" ? v : 0;
}
function setQ(p, n) {
  if (n > qOf(p)) {
    p.setDynamicProperty(QKEY, n);
    p.sendMessage("§6[Stellar Circuit]§r " + LINES[Math.min(n, LINES.length - 1)]);
    try { p.playSound("random.levelup"); } catch (e) {}
  }
}
function add(p, key, n) {
  const v = p.getDynamicProperty(key);
  const next = (typeof v === "number" ? v : 0) + n;
  p.setDynamicProperty(key, next);
  return next;
}
function countItem(p, id) {
  const inv = p.getComponent("minecraft:inventory");
  const c = inv && inv.container;
  if (!c) return 0;
  let n = 0;
  for (let i = 0; i < c.size; i++) {
    const it = c.getItem(i);
    if (it && it.typeId === id) n += it.amount;
  }
  return n;
}
function has(p, id) { return countItem(p, id) > 0; }
function hasAll(p, ids) { return ids.every((id) => has(p, id)); }

world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn) return;
  const p = ev.player;
  if (p.getDynamicProperty("sc:welcomed") === true) return;
  p.setDynamicProperty("sc:welcomed", true);
  p.setDynamicProperty(QKEY, 0);
  system.runTimeout(() => {
    p.sendMessage("§6[Stellar Circuit]§r Pre-release 0.2.0. A long craft-and-hunt chain is loaded.");
    p.sendMessage(LINES[0]);
    p.sendMessage("§7Use the Stellar Codex any time. Enable Beta APIs or the script does nothing.");
  }, 40);
});

world.afterEvents.itemUse.subscribe((ev) => {
  const p = ev.source;
  if (!p || p.typeId !== "minecraft:player") return;
  const id = ev.itemStack && ev.itemStack.typeId;
  if (id === "sc:quest_codex") {
    const q = Math.min(qOf(p), LINES.length - 1);
    p.onScreenDisplay.setActionBar(LINES[q]);
    p.sendMessage("§6[Codex]§r " + LINES[q]);
    p.sendMessage(`§7Kills ${p.getDynamicProperty(KILL_ANY)||0}/5 · heavies ${p.getDynamicProperty(KILL_HEAVY)||0} · drones ${p.getDynamicProperty(KILL_DRONE)||0} · titans ${p.getDynamicProperty(KILL_TITAN)||0}`);
    p.sendMessage(`§7Bricks ${p.getDynamicProperty(BRICKS)||0}/16 · lamps ${p.getDynamicProperty(LAMPS)||0}/8 · pylons ${p.getDynamicProperty(PYLON)||0}/1 · arcs ${p.getDynamicProperty(ARC)||0}`);
  }
  if (id === "sc:arc_wand" || id === "sc:frost_wand" || id === "sc:solar_wand" || id === "sc:grave_wand") {
    const head = p.getHeadLocation();
    const view = p.getViewDirection();
    const ents = p.dimension.getEntities({ location: head, maxDistance: 14, excludeTypes: ["minecraft:player", "minecraft:item"] });
    let hit = null;
    let best = 10;
    for (const e of ents) {
      if (!e || e.id === p.id) continue;
      const loc = e.location;
      const dx = loc.x - head.x, dy = loc.y - head.y, dz = loc.z - head.z;
      const dist = Math.hypot(dx, dy, dz) || 1;
      const dot = (dx / dist) * view.x + (dy / dist) * view.y + (dz / dist) * view.z;
      if (dot > 0.7 && dist < best) { best = dist; hit = e; }
    }
    if (hit) {
      const power = id === "sc:grave_wand" ? 9 : id === "sc:solar_wand" ? 7 : id === "sc:arc_wand" ? 6 : 5;
      try { hit.applyDamage(power, { cause: EntityDamageCause.magic, damagingEntity: p }); } catch (e) {}
      try { hit.applyKnockback(view.x, view.z, 0.55, 0.2); } catch (e) {}
      if (id === "sc:frost_wand") { try { hit.addEffect("slowness", 80, { amplifier: 1 }); } catch (e) {} }
      if (id === "sc:solar_wand") { try { p.addEffect("regeneration", 60, { amplifier: 0, showParticles: false }); } catch (e) {} }
      if (id === "sc:arc_wand") add(p, ARC, 1);
      p.onScreenDisplay.setActionBar("§bWand hit");
    } else {
      p.onScreenDisplay.setActionBar("§7Wand missed");
    }
  }
});

world.afterEvents.itemCompleteUse.subscribe((ev) => {
  const p = ev.source;
  const id = ev.itemStack && ev.itemStack.typeId;
  if (!p || p.typeId !== "minecraft:player" || !id) return;
  if (id === "sc:aether_apple") {
    p.addEffect("night_vision", 20 * 45, { amplifier: 0, showParticles: false });
    p.addEffect("regeneration", 20 * 6, { amplifier: 0, showParticles: true });
    add(p, ATE, 1);
    p.sendMessage("§bAether Apple§r: Night Vision 45s and a short Regeneration.");
  }
  const rationEffects = {
    "sc:dust_ration": ["saturation", 80],
    "sc:shard_ration": ["haste", 200],
    "sc:lumen_ration": ["night_vision", 400],
    "sc:circuit_ration": ["speed", 200],
    "sc:prism_ration": ["resistance", 200],
    "sc:orbit_ration": ["jump_boost", 200],
    "sc:titan_ration": ["strength", 160],
  };
  if (rationEffects[id]) {
    const [eff, ticks] = rationEffects[id];
    p.addEffect(eff, ticks, { amplifier: 0, showParticles: false });
  }
});

world.afterEvents.entityDie.subscribe((ev) => {
  const dead = ev.deadEntity;
  const src = ev.damageSource && ev.damageSource.damagingEntity;
  if (!src || src.typeId !== "minecraft:player" || !dead) return;
  if (!dead.typeId || !dead.typeId.startsWith("sc:")) return;
  add(src, KILL_ANY, 1);
  if (HEAVY.has(dead.typeId)) add(src, KILL_HEAVY, 1);
  if (dead.typeId === "sc:orbit_drone") add(src, KILL_DRONE, 1);
  if (dead.typeId === "sc:core_titan") add(src, KILL_TITAN, 1);
});

world.afterEvents.playerPlaceBlock.subscribe((ev) => {
  const id = ev.block && ev.block.typeId;
  const p = ev.player;
  if (!id || !p) return;
  if (id === "sc:shard_bricks") add(p, BRICKS, 1);
  if (id === "sc:circuit_lamp") add(p, LAMPS, 1);
  if (id === "sc:signal_pylon") add(p, PYLON, 1);
});

const DUST_TOOLS = ["sc:dust_sword", "sc:dust_pickaxe", "sc:dust_axe", "sc:dust_shovel", "sc:dust_hoe"];

system.runInterval(() => {
  for (const p of world.getPlayers()) {
    const q = qOf(p);
    if (q < 1 && countItem(p, "sc:dust_grit") >= 8) setQ(p, 1);
    if (q < 2 && has(p, "sc:dust_gem")) setQ(p, 2);
    if (q < 3 && hasAll(p, DUST_TOOLS)) setQ(p, 3);
    if (q < 4 && (p.getDynamicProperty(KILL_ANY) || 0) >= 5) setQ(p, 4);
    if (q < 5 && has(p, "sc:shard_gem")) setQ(p, 5);
    if (q < 6 && (p.getDynamicProperty(BRICKS) || 0) >= 16) setQ(p, 6);
    if (q < 7 && (p.getDynamicProperty(ATE) || 0) >= 1) setQ(p, 7);
    if (q < 8 && (p.getDynamicProperty(ARC) || 0) >= 1 && has(p, "sc:arc_wand")) setQ(p, 8);
    if (q < 9 && has(p, "sc:circuit_gem") && has(p, "sc:phase_pickaxe")) setQ(p, 9);
    if (q < 10 && (p.getDynamicProperty(KILL_HEAVY) || 0) >= 1) setQ(p, 10);
    if (has(p, "sc:hover_boots")) {
      const eq = p.getComponent("minecraft:equippable");
      const feet = eq && eq.getEquipment(EquipmentSlot.Feet);
      if (feet && feet.typeId === "sc:hover_boots") add(p, HOVER_TICKS, 1);
    }
    if (q < 11 && (p.getDynamicProperty(HOVER_TICKS) || 0) >= 30) setQ(p, 11);
    if (q < 12 && (p.getDynamicProperty(LAMPS) || 0) >= 8 && (p.getDynamicProperty(PYLON) || 0) >= 1) setQ(p, 12);
    const prismArmor = ["sc:prism_helmet", "sc:prism_chestplate", "sc:prism_leggings", "sc:prism_boots"];
    if (q < 13 && has(p, "sc:prism_gem") && prismArmor.some((id) => has(p, id))) setQ(p, 13);
    if (q < 14 && (p.getDynamicProperty(KILL_DRONE) || 0) >= 1) setQ(p, 14);
    if (q < 15 && has(p, "sc:orbit_gem") && has(p, "sc:grave_wand")) setQ(p, 15);
    if (q < 16 && (p.getDynamicProperty(KILL_TITAN) || 0) >= 1 && has(p, "sc:titan_gem")) setQ(p, 16);

    const eq = p.getComponent("minecraft:equippable");
    const feet = eq && eq.getEquipment(EquipmentSlot.Feet);
    if (feet && (feet.typeId === "sc:hover_boots" || (feet.typeId.endsWith("_boots") && feet.typeId.startsWith("sc:orbit")))) {
      p.addEffect("slow_falling", 40, { amplifier: 0, showParticles: false });
    }
    if (feet && feet.typeId === "sc:hover_boots") {
      p.addEffect("speed", 40, { amplifier: 0, showParticles: false });
    }
    const charms = {
      "sc:pulse_charm": ["speed", 0],
      "sc:ward_charm": ["resistance", 0],
      "sc:haste_charm": ["haste", 0],
      "sc:glow_charm": ["night_vision", 0],
      "sc:leap_charm": ["jump_boost", 1],
      "sc:feast_charm": ["saturation", 0],
    };
    for (const id of Object.keys(charms)) {
      if (has(p, id)) {
        const [eff, amp] = charms[id];
        p.addEffect(eff, 40, { amplifier: amp, showParticles: false });
      }
    }
  }
}, 20);
