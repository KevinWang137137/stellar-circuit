import { world, system, EquipmentSlot, EntityDamageCause } from "@minecraft/server";

const QKEY = "sc:quest";
const KILLS_W = "sc:kw";
const KILLS_S = "sc:ks";
const PLACED = "sc:pl";

const LINES = [
  "§bQuest 1/8§r  Collect §b8§r Aether Shards. Mine Aether Ore or kill Circuit Wisps.",
  "§bQuest 2/8§r  Craft a §bCircuit Core§r (shards + Aether Dust + a gold ingot).",
  "§bQuest 3/8§r  Kill §b3§r Circuit Wisps.",
  "§bQuest 4/8§r  Craft an §bArc Wand§r. Use it to fire an arc at the mob in front of you.",
  "§bQuest 5/8§r  Kill §b1§r Forge Sentinel and take its core and Node Key.",
  "§bQuest 6/8§r  Craft a §bPhase Pickaxe§r. It mines Aether Ore faster.",
  "§bQuest 7/8§r  Place §b12§r Circuit Plating blocks to build a small node.",
  "§bQuest 8/8§r  Craft §bHover Boots§r from Lumen Silk and shards. Wear them for slow falling and speed.",
  "§aThe stellar circuit is online.§r The codex reminds you: apples grant night vision, gel repairs gear, lamps light the way."
];

function qOf(p) {
  const v = p.getDynamicProperty(QKEY);
  return typeof v === "number" ? v : 0;
}
function setQ(p, n) {
  const cur = qOf(p);
  if (n > cur) {
    p.setDynamicProperty(QKEY, n);
    p.sendMessage("§6[Stellar Circuit]§r " + LINES[Math.min(n, LINES.length - 1)]);
    p.playSound("random.levelup");
  }
}
function add(p, key, n) {
  const v = p.getDynamicProperty(key);
  const next = (typeof v === "number" ? v : 0) + n;
  p.setDynamicProperty(key, next);
  return next;
}
function countItem(p, id) {
  const inv = p.getComponent("minecraft:inventory")?.container;
  if (!inv) return 0;
  let n = 0;
  for (let i = 0; i < inv.size; i++) {
    const it = inv.getItem(i);
    if (it && it.typeId === id) n += it.amount;
  }
  return n;
}
function hasItem(p, id) { return countItem(p, id) > 0; }

world.afterEvents.playerSpawn.subscribe((ev) => {
  const p = ev.player;
  if (!ev.initialSpawn) return;
  if (p.getDynamicProperty("sc:welcomed") === true) return;
  p.setDynamicProperty("sc:welcomed", true);
  p.setDynamicProperty(QKEY, 0);
  system.runTimeout(() => {
    p.sendMessage("§6[Stellar Circuit]§r Orbital wreckage and runes resonate on the same circuit.");
    p.sendMessage(LINES[0]);
    p.sendMessage("§7Hold the Stellar Codex and use it to check your quest. Grab one from the creative inventory, or craft it with a book and Lumen Silk.");
  }, 40);
});

world.afterEvents.itemUse.subscribe((ev) => {
  const p = ev.source;
  const id = ev.itemStack?.typeId;
  if (!p || p.typeId !== "minecraft:player") return;
  if (id === "sc:quest_codex") {
    const q = Math.min(qOf(p), LINES.length - 1);
    p.onScreenDisplay.setActionBar(LINES[q]);
    p.sendMessage("§6[Codex]§r " + LINES[q]);
    const kw = p.getDynamicProperty(KILLS_W) || 0;
    const ks = p.getDynamicProperty(KILLS_S) || 0;
    const pl = p.getDynamicProperty(PLACED) || 0;
    p.sendMessage(`§7Shards are in your inventory · Wisps ${kw}/3 · Sentinels ${ks}/1 · Plating ${pl}/12`);
  }
  if (id === "sc:arc_wand") {
    const dim = p.dimension;
    const head = p.getHeadLocation();
    const view = p.getViewDirection();
    let hit = null;
    const ents = dim.getEntities({ location: head, maxDistance: 12, excludeTypes: ["minecraft:player", "minecraft:item"] });
    let best = 8;
    for (const e of ents) {
      if (!e || e.id === p.id) continue;
      const loc = e.location;
      const dx = loc.x - head.x, dy = loc.y - head.y, dz = loc.z - head.z;
      const dist = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1;
      const dot = (dx/dist)*view.x + (dy/dist)*view.y + (dz/dist)*view.z;
      if (dot > 0.72 && dist < best) { best = dist; hit = e; }
    }
    if (hit) {
      try { hit.applyDamage(6, { cause: EntityDamageCause.magic, damagingEntity: p }); } catch (e) {}
      try { hit.applyKnockback(view.x, view.z, 0.6, 0.25); } catch (e) {}
      p.onScreenDisplay.setActionBar("§bArc hit");
    } else {
      p.onScreenDisplay.setActionBar("§7Arc missed");
    }
  }
});

world.afterEvents.itemCompleteUse.subscribe((ev) => {
  const p = ev.source;
  if (ev.itemStack?.typeId === "sc:aether_apple" && p?.typeId === "minecraft:player") {
    p.addEffect("night_vision", 20 * 45, { amplifier: 0, showParticles: false });
    p.addEffect("regeneration", 20 * 6, { amplifier: 0, showParticles: true });
    p.sendMessage("§bAether Apple§r: Night Vision for 45 seconds, plus a short Regeneration.");
  }
});

world.afterEvents.entityDie.subscribe((ev) => {
  const dead = ev.deadEntity;
  const src = ev.damageSource?.damagingEntity;
  if (!src || src.typeId !== "minecraft:player") return;
  if (dead.typeId === "sc:circuit_wisp") {
    const n = add(src, KILLS_W, 1);
    if (n >= 3) setQ(src, 3);
  }
  if (dead.typeId === "sc:forge_sentinel") {
    const n = add(src, KILLS_S, 1);
    if (n >= 1) setQ(src, 5);
  }
});

world.afterEvents.playerPlaceBlock.subscribe((ev) => {
  if (ev.block?.typeId === "sc:circuit_plating") {
    const n = add(ev.player, PLACED, 1);
    if (n >= 12) setQ(ev.player, 7);
  }
});

system.runInterval(() => {
  for (const p of world.getPlayers()) {
    const q = qOf(p);
    if (q < 1 && countItem(p, "sc:aether_shard") >= 8) setQ(p, 1);
    if (q < 2 && hasItem(p, "sc:circuit_core")) setQ(p, 2);
    if (q < 4 && hasItem(p, "sc:arc_wand")) setQ(p, 4);
    if (q < 6 && hasItem(p, "sc:phase_pickaxe")) setQ(p, 6);
    if (q < 8 && hasItem(p, "sc:hover_boots")) setQ(p, 8);

    const eq = p.getComponent("minecraft:equippable");
    const feet = eq?.getEquipment(EquipmentSlot.Feet);
    if (feet?.typeId === "sc:hover_boots") {
      p.addEffect("slow_falling", 40, { amplifier: 0, showParticles: false });
      p.addEffect("speed", 40, { amplifier: 0, showParticles: false });
    }
  }
}, 20);
