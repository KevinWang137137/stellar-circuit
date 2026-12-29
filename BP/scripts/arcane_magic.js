import { world, system, ItemStack, EquipmentSlot, EntityDamageCause } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

export const ARCANE_QUESTS = [
  [482,"have","sc:arcane_tome",1,"Obtain the Arcane Tome.","Arcane Awakening"],
  [483,"have","sc:arcane_essence",8,"Refine 8 Arcane Essence.","Arcane Awakening"],
  [484,"have","sc:arcane_altar",1,"Build an Arcane Altar.","Arcane Awakening"],
  [485,"arcane_learn","fire",1,"Research Flame magic.","Arcane Awakening"],
  [486,"arcane_learn","frost",1,"Research Frost magic.","Arcane Awakening"],
  [487,"arcane_learn","gale",1,"Research Gale magic.","Arcane Awakening"],
  [488,"arcane_learn","life",1,"Research Life magic.","Arcane Awakening"],
  [489,"arcane_learn","void",1,"Research Void magic.","Arcane Awakening"],
  [490,"arcane_cast","fire",10,"Cast Flame spells 10 times.","Arcane Awakening"],
  [491,"arcane_cast","frost",10,"Cast Frost spells 10 times.","Arcane Awakening"],
  [492,"arcane_synergy","any",5,"Cast magic while at least two different runes are equipped 5 times.","Arcane Awakening"],
  [493,"arcane_cast","any",50,"Cast any spell 50 times.","Arcane Awakening"]
];

const SPELLS = [
  { id:"fire", name:"Flame Bolt", focus:"sc:arcane_focus_flame", mana:18, color:"§6", description:"A focused bolt that damages and ignites a target.", cost:[["sc:arcane_essence",4],["minecraft:blaze_powder",2],["sc:rune_ink",1]], reforge:[["sc:arcane_essence",1],["minecraft:blaze_powder",1]] },
  { id:"frost", name:"Frost Bind", focus:"sc:arcane_focus_frost", mana:16, color:"§b", description:"Damages and slows a target with runic frost.", cost:[["sc:arcane_essence",4],["minecraft:ice",4],["sc:rune_ink",1]], reforge:[["sc:arcane_essence",1],["minecraft:ice",1]] },
  { id:"gale", name:"Gale Step", focus:"sc:arcane_focus_gale", mana:14, color:"§a", description:"Surrounds you with wind, granting speed and jump boost.", cost:[["sc:arcane_essence",4],["minecraft:feather",4],["sc:comet_chip",1]], reforge:[["sc:arcane_essence",1],["minecraft:feather",1]] },
  { id:"life", name:"Life Weave", focus:"sc:arcane_focus_life", mana:20, color:"§d", description:"Weaves life energy into regeneration and protection.", cost:[["sc:arcane_essence",6],["minecraft:glowstone_dust",2],["sc:ward_stone",1]], reforge:[["sc:arcane_essence",1],["minecraft:glowstone_dust",1]] },
  { id:"void", name:"Void Snare", focus:"sc:arcane_focus_void", mana:24, color:"§5", description:"Strikes a target with void energy and weakens it.", cost:[["sc:arcane_essence",8],["minecraft:ender_pearl",2],["sc:null_flask",1],["sc:rune_void",1]], reforge:[["sc:arcane_essence",1],["minecraft:ender_pearl",1]] }
];

const MAX_MANA = 100;
const MANA_KEY = "sc:arcane_mana";
const SPELLS_KEY = "sc:arcane_spells";

function localeOf(player) {
  try {
    const saved = player.getDynamicProperty("sc:locale_override");
    if (typeof saved === "string" && saved !== "auto") return saved.replace("-", "_");
  } catch (e) {}
  try { return String(player.clientSystemInfo.locale || "en_US").replace("-", "_"); } catch (e) { return "en_US"; }
}
function localized(player, en, zh, tw, ja) {
  const locale = localeOf(player);
  if (locale.startsWith("zh_TW") || locale.startsWith("zh-Hant")) return tw;
  if (locale.startsWith("zh")) return zh;
  if (locale.startsWith("ja")) return ja;
  return en;
}
function manaOf(player) {
  let value = player.getDynamicProperty(MANA_KEY);
  if (typeof value !== "number" || !Number.isFinite(value)) {
    value = MAX_MANA;
    player.setDynamicProperty(MANA_KEY, value);
  }
  return Math.max(0, Math.min(MAX_MANA, value));
}
function setMana(player, value) {
  const next = Math.max(0, Math.min(MAX_MANA, value));
  player.setDynamicProperty(MANA_KEY, next);
  return next;
}
function knownSpells(player) {
  const raw = player.getDynamicProperty(SPELLS_KEY);
  return new Set(typeof raw === "string" ? raw.split(",").filter(Boolean) : []);
}
function saveSpells(player, spells) {
  player.setDynamicProperty(SPELLS_KEY, [...spells].sort().join(","));
}
function inventory(player) {
  try {
    const component = player.getComponent("minecraft:inventory");
    return component && component.container;
  } catch (e) { return undefined; }
}
function countItem(player, id) {
  const container = inventory(player);
  if (!container) return 0;
  let count = 0;
  for (let i = 0; i < container.size; i++) {
    try {
      const stack = container.getItem(i);
      if (stack && stack.typeId === id) count += stack.amount;
    } catch (e) {}
  }
  return count;
}
function takeItem(player, id, amount) {
  const container = inventory(player);
  if (!container || countItem(player,id) < amount) return false;
  let remaining = amount;
  for (let i = 0; i < container.size && remaining > 0; i++) {
    const stack = container.getItem(i);
    if (!stack || stack.typeId !== id) continue;
    const removed = Math.min(stack.amount, remaining);
    stack.amount -= removed;
    container.setItem(i, stack.amount > 0 ? stack : undefined);
    remaining -= removed;
  }
  return remaining === 0;
}
function giveItem(player, id, amount) {
  const container = inventory(player);
  const stack = new ItemStack(id, amount);
  if (!container) {
    player.dimension.spawnItem(stack, player.location);
    return;
  }
  const leftover = container.addItem(stack);
  if (leftover) player.dimension.spawnItem(leftover, player.location);
}
function materialName(player,id) {
  const names = {
    "sc:prism_gem":["Prism Gem","棱镜宝石","稜鏡寶石","プリズムジェム"],
    "sc:rune_ink":["Rune Ink","符文墨水","符文墨水","ルーンインク"],
    "minecraft:amethyst_shard":["Amethyst Shard","紫水晶碎片","紫水晶碎片","アメジストの欠片"],
    "minecraft:blaze_powder":["Blaze Powder","烈焰粉","烈焰粉","ブレイズパウダー"],
    "minecraft:ice":["Ice","冰","冰","氷"],
    "minecraft:feather":["Feather","羽毛","羽毛","羽根"],
    "sc:comet_chip":["Comet Chip","彗星芯片","彗星晶片","彗星チップ"],
    "minecraft:glowstone_dust":["Glowstone Dust","荧石粉","螢石粉","グロウストーンダスト"],
    "sc:ward_stone":["Ward Stone","守护石","守護石","守護石"],
    "minecraft:ender_pearl":["Ender Pearl","末影珍珠","終界珍珠","エンダーパール"],
    "sc:null_flask":["Null Flask","虚空烧瓶","虛空燒瓶","ヌルフラスコ"],
    "sc:rune_void":["Void Rune","虚空符文","虛空符文","虚空のルーン"],
    "minecraft:book":["Book","书","書","本"]
  };
  const values=names[id];
  if(!values)return id.replace("sc:","").replace("minecraft:","").replace(/_/g," ");
  const locale=localeOf(player);
  return locale.startsWith("ja")?values[3]:locale==="zh_TW"?values[2]:locale.startsWith("zh")?values[1]:values[0];
}
function costText(player, cost) {
  return cost.map(([id, amount]) => materialName(player,id) + " ×" + amount + " (" + countItem(player,id) + ")").join("  ·  ");
}
function hasCost(player, cost) {
  return cost.every(([id, amount]) => countItem(player,id) >= amount);
}
function payCost(player, cost) {
  if (!hasCost(player,cost)) return false;
  for (const [id, amount] of cost) if (!takeItem(player,id,amount)) return false;
  return true;
}
function show(player, form, handler) {
  form.show(player).then(response => {
    if (!response || response.canceled || response.selection === undefined) return;
    handler(response.selection);
  }).catch(() => {
    try { player.onScreenDisplay.setActionBar("§cArcane interface unavailable. Close other forms and try again."); } catch (e) {}
  });
}
function spellName(player, spell) {
  const names = {
    fire:["Flame Bolt","烈焰飞弹","烈焰飛彈","炎のボルト"],
    frost:["Frost Bind","寒霜缚束","寒霜縛束","氷結の束縛"],
    gale:["Gale Step","疾风跃步","疾風躍歩","疾風のステップ"],
    life:["Life Weave","生命编织","生命編織","生命の織り"],
    void:["Void Snare","虚空束缚","虛空束縛","虚空の罠"]
  };
  const locale=localeOf(player), values=names[spell.id]||[spell.name,spell.name,spell.name,spell.name];
  return locale.startsWith("ja")?values[3]:locale==="zh_TW"?values[2]:locale.startsWith("zh")?values[1]:values[0];
}
function spellDescription(player, spell) {
  const descriptions = {
    fire:["A focused bolt that damages and ignites a target.","集中能量攻击目标并使其燃烧。","集中能量攻擊目標並使其燃燒。","標的に集中した炎を放ち、ダメージと着火を与える。"],
    frost:["Damages and slows a target with runic frost.","以符文寒霜伤害并减缓目标。","以符文寒霜傷害並減緩目標。","ルーンの氷で標的にダメージを与え、動きを遅くする。"],
    gale:["Surrounds you with wind, granting speed and jump boost.","风之力环绕自身，提升速度与跳跃能力。","風之力環繞自身，提升速度與跳躍能力。","風をまとい、移動速度と跳躍力を高める。"],
    life:["Weaves life energy into regeneration and protection.","编织生命能量，获得恢复与防护。","編織生命能量，獲得恢復與防護。","生命の力を織り込み、回復と防護を得る。"],
    void:["Strikes a target with void energy and weakens it.","以虚空能量打击目标并削弱它。","以虛空能量打擊目標並削弱它。","虚空の力で標的を攻撃し、弱体化させる。"]
  };
  const locale=localeOf(player), values=descriptions[spell.id]||[spell.description,spell.description,spell.description,spell.description];
  return locale.startsWith("ja")?values[3]:locale==="zh_TW"?values[2]:locale.startsWith("zh")?values[1]:values[0];
}
function spellById(id) { return SPELLS.find(spell => spell.id === id); }

function openArcaneTome(player) {
  const known = knownSpells(player);
  const learned = SPELLS.filter(spell => known.has(spell.id));
  const body = localized(player,
    "§7A field guide to the five schools of Arcane magic.\n\n§bMana: §f" + manaOf(player) + " / " + MAX_MANA + "\n§7Mana regenerates over time. Hold a learned Focus and use it to cast.",
    "§7记录五大学派的奥术魔法。\n\n§b魔力：§f" + manaOf(player) + " / " + MAX_MANA + "\n§7魔力会随时间恢复。手持已解锁的法术媒介并使用，即可施法。",
    "§7記錄五大學派的奧術魔法。\n\n§b魔力：§f" + manaOf(player) + " / " + MAX_MANA + "\n§7魔力會隨時間恢復。手持已解鎖的法術媒介並使用，即可施法。",
    "§7五つの流派の秘術を記録した魔導書。\n\n§bマナ：§f" + manaOf(player) + " / " + MAX_MANA + "\n§7マナは時間経過で回復します。習得済みのフォーカスを使用して詠唱します。");
  const form = new ActionFormData().title("✦ " + localized(player,"Arcane Tome","奥术魔法书","奧術魔法書","秘術の魔導書")).body(body);
  for (const spell of SPELLS) {
    const unlocked = known.has(spell.id);
    form.button((unlocked ? spell.color + "✦ " : "§8◇ ") + spellName(player,spell) + (unlocked ? " §a· " + localized(player,"Learned","已掌握","已掌握","習得済み") : " §8· " + localized(player,"Undiscovered","未研究","未研究","未研究")));
  }
  form.button("§8" + localized(player,"Close","关闭","關閉","閉じる"));
  show(player,form,selection => {
    const spell = SPELLS[selection];
    if (!spell || !known.has(spell.id)) { openArcaneTome(player); return; }
    const confirm = new ActionFormData().title(spell.color + spellName(player,spell))
      .body(spellDescription(player,spell) + "\\n\\n" + localized(player,"Reforge a replacement Focus?","是否重新制作一个法术媒介？","是否重新製作一個法術媒介？","フォーカスを再製作しますか？") + "\\n§7" + costText(player,spell.reforge));
    confirm.button("§a" + localized(player,"Reforge Focus","重制媒介","重製媒介","フォーカスを再製作"));
    confirm.button("§8" + localized(player,"Back","返回","返回","戻る"));
    show(player,confirm,choice => {
      if (choice !== 0) { openArcaneTome(player); return; }
      if (!payCost(player,spell.reforge)) { player.sendMessage("§c" + localized(player,"Not enough materials.","材料不足。","材料不足。","素材が足りません。")); return; }
      giveItem(player,spell.focus,1);
      player.playSound("random.levelup");
      player.sendMessage("§b✦ " + localized(player,"Focus reforged: ","已重制法术媒介：","已重製法術媒介：","フォーカスを再製作：") + spellName(player,spell));
    });
  });
}

function openArcaneAltar(player) {
  const known = knownSpells(player);
  const refineCost = [["sc:prism_gem",1],["sc:rune_ink",2],["minecraft:amethyst_shard",2]];
  const form = new ActionFormData().title("✦ " + localized(player,"Arcane Altar","奥术祭坛","奧術祭壇","秘術の祭壇"))
    .body(localized(player,
      "§7Distill Arcane Essence and research spells. Rune resonance improves every spell.\n\n§bMana: §f" + manaOf(player) + " / " + MAX_MANA,
      "§7提炼奥术精华并研究法术。符文共鸣能够强化所有法术。\n\n§b魔力：§f" + manaOf(player) + " / " + MAX_MANA,
      "§7提煉奧術精華並研究法術。符文共鳴能強化所有法術。\n\n§b魔力：§f" + manaOf(player) + " / " + MAX_MANA,
      "§7秘術の精髄を精製し、呪文を研究します。ルーン共鳴はすべての呪文を強化します。\n\n§bマナ：§f" + manaOf(player) + " / " + MAX_MANA));
  form.button("§d✧ " + localized(player,"Distill 4 Arcane Essence","提炼 4 个奥术精华","提煉 4 個奧術精華","秘術の精髄を4個精製") + "\n§7" + costText(player,refineCost));
  for (const spell of SPELLS) {
    const unlocked = known.has(spell.id);
    form.button((unlocked ? "§a✓ " : spell.color + "◇ ") + spellName(player,spell) + (unlocked ? " §a· " + localized(player,"Researched","已研究","已研究","研究済み") : "\n§7" + costText(player,spell.cost)));
  }
  form.button("§8" + localized(player,"Close","关闭","關閉","閉じる"));
  show(player,form,selection => {
    if (selection === 0) {
      if (!payCost(player,refineCost)) { player.sendMessage("§c" + localized(player,"Not enough materials to distill essence.","提炼材料不足。","提煉材料不足。","精製素材が足りません。")); openArcaneAltar(player); return; }
      giveItem(player,"sc:arcane_essence",4);
      player.playSound("random.levelup");
      player.sendMessage("§d✧ " + localized(player,"Distilled 4 Arcane Essence.","获得了 4 个奥术精华。","獲得了 4 個奧術精華。","秘術の精髄を4個精製しました。"));
      openArcaneAltar(player);
      return;
    }
    const spell = SPELLS[selection-1];
    if (!spell) return;
    if (known.has(spell.id)) { player.sendMessage("§a" + localized(player,"This spell is already researched.","该法术已经研究。","該法術已經研究。","この呪文は研究済みです。")); openArcaneAltar(player); return; }
    if (!payCost(player,spell.cost)) { player.sendMessage("§c" + localized(player,"Not enough research materials.","研究材料不足。","研究材料不足。","研究素材が足りません。")); openArcaneAltar(player); return; }
    known.add(spell.id);
    saveSpells(player,known);
    player.setDynamicProperty("sc:arcane_learn:"+spell.id,1);
    giveItem(player,spell.focus,1);
    player.playSound("random.levelup");
    player.sendMessage("§d✧ " + localized(player,"Spell researched: ","已研究法术：","已研究法術：","呪文を研究しました：") + spellName(player,spell));
    openArcaneAltar(player);
  });
}

function equippedRunes(player) {
  const result = Object.create(null);
  let equipment;
  try { equipment = player.getComponent("minecraft:equippable"); } catch (e) {}
  if (!equipment) return result;
  for (const slot of [EquipmentSlot.Mainhand,EquipmentSlot.Head,EquipmentSlot.Chest,EquipmentSlot.Legs,EquipmentSlot.Feet]) {
    try {
      const item = equipment.getEquipment(slot);
      if (!item) continue;
      const rune = item.getDynamicProperty("sc:rune");
      if (typeof rune !== "string" || !rune.startsWith("sc:rune_")) continue;
      const key = rune.slice("sc:rune_".length);
      const level = Number(item.getDynamicProperty("sc:rune_level") || 1);
      result[key] = Math.max(result[key] || 0,Math.max(1,Math.min(3,level)));
    } catch (e) {}
  }
  return result;
}
function findTarget(player, maxDistance = 14) {
  const head = player.getHeadLocation(), view = player.getViewDirection();
  let entities = [];
  try { entities = player.dimension.getEntities({location:head,maxDistance,excludeTypes:["minecraft:player","minecraft:item"]}); } catch (e) {}
  let best = maxDistance, target = null;
  for (const entity of entities) {
    if (!entity || entity.id === player.id) continue;
    const loc = entity.location;
    const dx = loc.x-head.x, dy = loc.y-head.y, dz = loc.z-head.z;
    const distance = Math.hypot(dx,dy,dz) || 1;
    const dot = (dx/distance)*view.x+(dy/distance)*view.y+(dz/distance)*view.z;
    if (dot > 0.72 && distance < best) { best = distance; target = entity; }
  }
  return target;
}
function castSpell(player, spell) {
  const known = knownSpells(player);
  if (!known.has(spell.id)) {
    player.sendMessage("§c" + localized(player,"Research this spell at an Arcane Altar first.","请先在奥术祭坛研究该法术。","請先在奧術祭壇研究該法術。","先に秘術の祭壇でこの呪文を研究してください。"));
    return;
  }
  const runes = equippedRunes(player);
  const runeCount = Object.keys(runes).length;
  const stellar = runes.stellar || 0, insight = runes.insight || 0, ward = runes.ward || 0;
  const swift = runes.swift || 0, voidRune = runes.void || 0;
  const resonance = Math.max(0,runeCount-1);
  const costMultiplier = Math.max(0.62,1-0.07*stellar-0.05*insight-0.025*resonance);
  const manaCost = Math.max(1,Math.ceil(spell.mana*costMultiplier));
  const mana = manaOf(player);
  if (mana < manaCost) {
    player.onScreenDisplay.setActionBar("§b✧ " + localized(player,"Not enough mana: ","魔力不足：","魔力不足：","マナ不足：") + mana + "/" + manaCost);
    return;
  }
  const power = 1 + 0.08*stellar + 0.07*voidRune + 0.06*resonance;
  const target = ["fire","frost","void"].includes(spell.id) ? findTarget(player) : null;
  if (["fire","frost","void"].includes(spell.id) && !target) {
    player.onScreenDisplay.setActionBar("§7" + localized(player,"Aim at a nearby creature.","请瞄准附近的生物。","請瞄準附近的生物。","近くのモブを狙ってください。"));
    return;
  }
  setMana(player,mana-manaCost);
  try {
    if (spell.id === "fire") {
      target.applyDamage(7*power,{cause:EntityDamageCause.magic,damagingEntity:player});
      try { target.setOnFire(3,true); } catch (e) {}
    } else if (spell.id === "frost") {
      target.applyDamage(4*power,{cause:EntityDamageCause.magic,damagingEntity:player});
      target.addEffect("slowness",100+swift*20,{amplifier:1,showParticles:true});
      target.addEffect("weakness",60,{amplifier:0,showParticles:false});
    } else if (spell.id === "gale") {
      player.addEffect("speed",100+swift*30,{amplifier:Math.min(2,swift),showParticles:true});
      player.addEffect("jump_boost",80+swift*20,{amplifier:Math.min(2,swift),showParticles:true});
      try { const view=player.getViewDirection(); player.applyKnockback(view.x,view.z,0.85+swift*0.12,0.18); } catch (e) {}
    } else if (spell.id === "life") {
      player.addEffect("regeneration",100+ward*30,{amplifier:Math.min(2,ward),showParticles:true});
      if (ward > 0) player.addEffect("resistance",80+ward*20,{amplifier:Math.min(1,ward-1),showParticles:false});
      player.addEffect("absorption",80,{amplifier:0,showParticles:false});
    } else if (spell.id === "void") {
      target.applyDamage(8*power,{cause:EntityDamageCause.magic,damagingEntity:player});
      target.addEffect("slowness",100+voidRune*25,{amplifier:Math.min(3,voidRune),showParticles:true});
      target.addEffect("weakness",80,{amplifier:Math.min(1,voidRune),showParticles:false});
    }
  } catch (error) {
    try { player.sendMessage("§c" + localized(player,"The spell failed. Please report this issue.","法术施放失败，请反馈此问题。","法術施放失敗，請回報此問題。","呪文の詠唱に失敗しました。問題を報告してください。")); } catch (e) {}
    setMana(player,mana);
    return;
  }
  player.setDynamicProperty("sc:arcane_cast:any",(Number(player.getDynamicProperty("sc:arcane_cast:any"))||0)+1);
  player.setDynamicProperty("sc:arcane_cast:"+spell.id,(Number(player.getDynamicProperty("sc:arcane_cast:"+spell.id))||0)+1);
  if (resonance > 0) player.setDynamicProperty("sc:arcane_synergy",(Number(player.getDynamicProperty("sc:arcane_synergy"))||0)+1);
  try { player.playSound("random.orb"); } catch (e) {}
  const runeLabel = resonance > 0 ? localized(player," · Rune resonance ×"," · 符文共鸣 ×"," · 符文共鳴 ×"," · ルーン共鳴 ×")+ (runeCount) : "";
  player.onScreenDisplay.setActionBar(spell.color+"✧ "+spellName(player,spell)+" §7· -"+manaCost+" "+localized(player,"mana","魔力","魔力","マナ")+runeLabel+" §8("+manaOf(player)+"/"+MAX_MANA+")");
}

export function initializeArcaneMagic() {
  world.afterEvents.playerSpawn.subscribe(event => {
    const player = event.player;
    system.runTimeout(() => { try { manaOf(player); } catch (e) {} },1);
  });
  system.runInterval(() => {
    for (const player of world.getPlayers()) {
      try {
        const runes = equippedRunes(player);
        const regen = 1 + 0.35*(runes.insight||0);
        const current = manaOf(player);
        if (current < MAX_MANA) setMana(player,current+regen);
      } catch (e) {}
    }
  },20);
  world.afterEvents.playerInteractWithBlock.subscribe(event => {
    if (event.player && event.block && event.block.typeId === "sc:arcane_altar") {
      system.runTimeout(() => openArcaneAltar(event.player),1);
    }
  });
  world.afterEvents.itemUse.subscribe(event => {
    const player = event.source;
    const id = event.itemStack && event.itemStack.typeId;
    if (!player || player.typeId !== "minecraft:player" || !id) return;
    if (id === "sc:arcane_tome") { system.runTimeout(() => openArcaneTome(player),1); return; }
    const spell = SPELLS.find(entry => entry.focus === id);
    if (spell) castSpell(player,spell);
  });
}
