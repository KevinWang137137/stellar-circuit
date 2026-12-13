import { world, system, EquipmentSlot, EntityDamageCause } from "@minecraft/server";

const QKEY = "sc:quest";
const KILLS_W = "sc:kw";
const KILLS_S = "sc:ks";
const PLACED = "sc:pl";

const LINES = [
  "§b任务 1/8§r  收集 §b8§r 个星辉碎片。挖星辉矿，或击杀回路精灵。",
  "§b任务 2/8§r  合成 §b回路核心§r（碎片 + 星辉尘 + 金锭）。",
  "§b任务 3/8§r  击杀 §b3§r 只回路精灵。",
  "§b任务 4/8§r  合成 §b弧光杖§r。右键对前方敌人施放弧光。",
  "§b任务 5/8§r  击杀 §b1§r 只铸炉哨兵，夺取核心与节点钥匙。",
  "§b任务 6/8§r  合成 §b相位镐§r。它对星辉矿更快。",
  "§b任务 7/8§r  放置 §b12§r 块回路镀板，建一座小型节点。",
  "§b任务 8/8§r  用流光丝与碎片合成 §b悬浮靴§r。穿上后缓降并加速。",
  "§a星辉回路已接通。§r 法典会周期性提示今日便利：苹果给夜视，凝胶修装备，灯照路。"
];

function qOf(p) {
  const v = p.getDynamicProperty(QKEY);
  return typeof v === "number" ? v : 0;
}
function setQ(p, n) {
  const cur = qOf(p);
  if (n > cur) {
    p.setDynamicProperty(QKEY, n);
    p.sendMessage("§6[星辉回路]§r " + LINES[Math.min(n, LINES.length - 1)]);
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
    p.sendMessage("§6[星辉回路]§r 轨道残骸与符文在同一条回路上共鸣。");
    p.sendMessage(LINES[0]);
    p.sendMessage("§7手持星辉法典并使用，可随时查看当前任务。创造栏可领取法典，或用书+流光丝合成。");
  }, 40);
});

world.afterEvents.itemUse.subscribe((ev) => {
  const p = ev.source;
  const id = ev.itemStack?.typeId;
  if (!p || p.typeId !== "minecraft:player") return;
  if (id === "sc:quest_codex") {
    const q = Math.min(qOf(p), LINES.length - 1);
    p.onScreenDisplay.setActionBar(LINES[q]);
    p.sendMessage("§6[法典]§r " + LINES[q]);
    const kw = p.getDynamicProperty(KILLS_W) || 0;
    const ks = p.getDynamicProperty(KILLS_S) || 0;
    const pl = p.getDynamicProperty(PLACED) || 0;
    p.sendMessage(`§7进度碎片相关见背包 · 精灵击杀 ${kw}/3 · 哨兵 ${ks}/1 · 镀板 ${pl}/12`);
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
      p.onScreenDisplay.setActionBar("§b弧光命中");
    } else {
      p.onScreenDisplay.setActionBar("§7弧光落空");
    }
  }
});

world.afterEvents.itemCompleteUse.subscribe((ev) => {
  const p = ev.source;
  if (ev.itemStack?.typeId === "sc:aether_apple" && p?.typeId === "minecraft:player") {
    p.addEffect("night_vision", 20 * 45, { amplifier: 0, showParticles: false });
    p.addEffect("regeneration", 20 * 6, { amplifier: 0, showParticles: true });
    p.sendMessage("§b星辉苹果§r：夜视 45 秒，生命恢复片刻。");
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
