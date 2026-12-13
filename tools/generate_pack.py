#!/usr/bin/env python3
"""Generate the Stellar Circuit Bedrock add-on content. Pre-release scale."""
import json, os, random, shutil
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BP = os.path.join(ROOT, "BP")
RP = os.path.join(ROOT, "RP")

# Keep manifests, wipe generated content folders.
KEEP_BP = {"manifest.json", "pack_icon.png"}
KEEP_RP = {"manifest.json", "pack_icon.png"}

def reset_tree(base, keep):
    for name in os.listdir(base):
        if name in keep or name.startswith("."):
            continue
        path = os.path.join(base, name)
        if os.path.isdir(path):
            shutil.rmtree(path)
        else:
            os.remove(path)

reset_tree(BP, KEEP_BP)
reset_tree(RP, KEEP_RP)

def dump(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        if isinstance(obj, str):
            f.write(obj)
        else:
            json.dump(obj, f, indent=2)
            f.write("\n")

def png(path, img):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path)

def palette(name):
    rng = random.Random(name)
    return tuple(rng.randint(40, 230) for _ in range(3)) + (255,)

def block_tex(name, kind):
    rng = random.Random("b"+name)
    base = palette(name)
    img = Image.new("RGBA", (16, 16), base)
    px = img.load()
    for y in range(16):
        for x in range(16):
            v = rng.randint(-22, 18)
            r, g, b, a = base
            px[x, y] = (max(0, min(255, r+v)), max(0, min(255, g+v)), max(0, min(255, b+v)), 255)
    accent = palette(name+"acc")
    if kind == "ore":
        for _ in range(6):
            x, y = rng.randint(1, 13), rng.randint(1, 13)
            px[x, y] = accent
            px[min(15, x+1), y] = (255, 255, 255, 255)
    elif kind == "lamp":
        for y in range(4, 12):
            for x in range(4, 12):
                px[x, y] = accent
        for y in range(6, 10):
            for x in range(6, 10):
                px[x, y] = (255, 255, 220, 255)
    elif kind == "glass":
        for y in range(16):
            for x in range(16):
                if (x+y) % 4 == 0:
                    px[x, y] = accent
    elif kind == "brick":
        for y in range(16):
            if y % 4 == 0:
                for x in range(16):
                    r, g, b, a = px[x, y]
                    px[x, y] = (max(0, r-40), max(0, g-40), max(0, b-40), 255)
    for i in range(16):
        r, g, b, a = px[i, 15]
        px[i, 15] = (max(0, r-28), max(0, g-28), max(0, b-28), 255)
    png(os.path.join(RP, "textures", "blocks", name+".png"), img)

def item_tex(name, kind):
    rng = random.Random("i"+name)
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    c = palette(name)[:3]
    fill = c + (255,)
    if kind == "gem":
        d.polygon([(8, 1), (14, 8), (8, 15), (2, 8)], fill=fill)
    elif kind == "dust":
        for _ in range(7):
            x, y = rng.randint(2, 12), rng.randint(2, 12)
            d.rectangle((x, y, x+2, y+2), fill=fill)
    elif kind == "sword":
        d.polygon([(7, 1), (10, 1), (9, 11), (7, 11)], fill=fill)
        d.rectangle((5, 11, 12, 13), fill=(50, 50, 60, 255))
    elif kind == "pick":
        d.polygon([(2, 3), (14, 3), (12, 6), (9, 6), (9, 14), (7, 14), (7, 6), (4, 6)], fill=fill)
    elif kind == "axe":
        d.polygon([(3, 2), (12, 2), (12, 8), (8, 8), (8, 15), (6, 15), (6, 6), (3, 6)], fill=fill)
    elif kind == "shovel":
        d.polygon([(6, 1), (10, 1), (11, 6), (5, 6)], fill=fill)
        d.rectangle((7, 6, 8, 15), fill=(110, 80, 50, 255))
    elif kind == "hoe":
        d.polygon([(4, 2), (13, 2), (13, 5), (8, 5), (8, 15), (6, 15), (6, 5), (4, 5)], fill=fill)
    elif kind == "helm":
        d.rectangle((3, 3, 12, 10), fill=fill)
        d.rectangle((4, 10, 11, 13), fill=fill)
    elif kind == "chest":
        d.rectangle((3, 2, 12, 13), fill=fill)
        d.rectangle((1, 3, 3, 8), fill=fill)
        d.rectangle((12, 3, 14, 8), fill=fill)
    elif kind == "legs":
        d.rectangle((4, 1, 11, 6), fill=fill)
        d.rectangle((4, 6, 7, 14), fill=fill)
        d.rectangle((8, 6, 11, 14), fill=fill)
    elif kind == "boots":
        d.polygon([(3, 4), (7, 4), (7, 8), (13, 8), (13, 13), (3, 13)], fill=fill)
    elif kind == "food":
        d.ellipse((3, 3, 13, 14), fill=fill)
    elif kind == "wand":
        d.line((3, 13, 12, 3), fill=(90, 60, 40, 255), width=2)
        d.ellipse((9, 1, 15, 7), fill=fill)
    else:
        d.rectangle((3, 3, 12, 12), fill=fill)
        d.rectangle((6, 6, 9, 9), fill=(255, 255, 255, 255))
    png(os.path.join(RP, "textures", "items", name+".png"), img)

def entity_tex(name):
    rng = random.Random("e"+name)
    img = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    c = palette(name)
    d.ellipse((6, 6, 58, 58), fill=c)
    d.ellipse((18, 18, 46, 46), fill=palette(name+"eye"))
    d.rectangle((8, 40, 56, 56), fill=palette(name+"b"))
    png(os.path.join(RP, "textures", "entity", name+".png"), img)

TIERS = [
    ("dust", "Aether Dust", 1),
    ("shard", "Aether Shard", 2),
    ("lumen", "Lumen", 3),
    ("circuit", "Circuit", 4),
    ("prism", "Prism", 5),
    ("orbit", "Orbit", 6),
    ("titan", "Titan", 7),
]

BLOCKS = []  # (id, title, kind, light, seconds, category)
ITEMS = []   # (id, title, kind, stack, category, extra dict)
MOBS = []    # dicts

for key, title, tier in TIERS:
    BLOCKS.append((f"sc:{key}_ore", f"{title} Ore", "ore", 0, 2.2+tier*0.2, "nature"))
    BLOCKS.append((f"sc:{key}_block", f"Block of {title}", "block", 0, 3.0, "construction"))
    BLOCKS.append((f"sc:{key}_bricks", f"{title} Bricks", "brick", 0, 2.4, "construction"))
    BLOCKS.append((f"sc:{key}_lamp", f"{title} Lamp", "lamp", min(15, 4+tier*1), 0.5, "construction"))
    BLOCKS.append((f"sc:{key}_glass", f"{title} Glass", "glass", 0, 0.4, "construction"))
    ITEMS.append((f"sc:{key}_gem", f"{title} Gem", "gem", 64, "items", {}))
    ITEMS.append((f"sc:{key}_grit", f"{title} Grit", "dust", 64, "items", {}))
    ITEMS.append((f"sc:{key}_ration", f"{title} Ration", "food", 16, "nature", {
        "minecraft:food": {"nutrition": 2+tier, "saturation_modifier": 0.4, "can_always_eat": tier >= 5},
        "minecraft:use_animation": "eat",
        "minecraft:use_modifiers": {"use_duration": 1.4, "movement_modifier": 0.4},
    }))
    dmg = 3 + tier
    dura = 120 * tier
    speed = 3 + tier
    for tool, label, kind in (
        ("sword", "Sword", "sword"),
        ("pickaxe", "Pickaxe", "pick"),
        ("axe", "Axe", "axe"),
        ("shovel", "Shovel", "shovel"),
        ("hoe", "Hoe", "hoe"),
    ):
        extra = {
            "minecraft:hand_equipped": True,
            "minecraft:durability": {"max_durability": dura},
            "minecraft:damage": dmg if tool in ("sword", "axe") else max(1, dmg-3),
            "minecraft:enchantable": {"slot": tool if tool != "shovel" else "shovel", "value": 8+tier},
            "minecraft:repairable": {"repair_items": [{"items": [f"sc:{key}_gem"], "repair_amount": 40*tier}]},
        }
        if tool == "pickaxe":
            extra["minecraft:digger"] = {"use_efficiency": True, "destroy_speeds": [
                {"speed": speed, "block": {"tags": "q.any_tag('minecraft:is_pickaxe_item_destructible')" }},
                {"speed": speed+2, "block": f"sc:{key}_ore"},
            ]}
        elif tool == "axe":
            extra["minecraft:digger"] = {"use_efficiency": True, "destroy_speeds": [
                {"speed": speed, "block": {"tags": "q.any_tag('minecraft:is_axe_item_destructible')" }},
            ]}
        elif tool == "shovel":
            extra["minecraft:digger"] = {"use_efficiency": True, "destroy_speeds": [
                {"speed": speed, "block": {"tags": "q.any_tag('minecraft:is_shovel_item_destructible')" }},
            ]}
        elif tool == "hoe":
            extra["minecraft:digger"] = {"use_efficiency": True, "destroy_speeds": [
                {"speed": speed, "block": {"tags": "q.any_tag('minecraft:is_hoe_item_destructible')" }},
            ]}
        elif tool == "sword":
            extra["minecraft:digger"] = {"use_efficiency": False, "destroy_speeds": [
                {"speed": 2, "block": {"tags": "q.any_tag('minecraft:is_sword_item_destructible')" }},
            ]}
        ITEMS.append((f"sc:{key}_{tool}", f"{title} {label}", kind, 1, "equipment", extra))
    for slot, label, kind, wear in (
        ("helmet", "Helmet", "helm", "slot.armor.head"),
        ("chestplate", "Chestplate", "chest", "slot.armor.chest"),
        ("leggings", "Leggings", "legs", "slot.armor.legs"),
        ("boots", "Boots", "boots", "slot.armor.feet"),
    ):
        prot = tier if slot != "chestplate" else tier+1
        ench = {"helmet": "armor_head", "chestplate": "armor_torso", "leggings": "armor_legs", "boots": "armor_feet"}[slot]
        ITEMS.append((f"sc:{key}_{slot}", f"{title} {label}", kind, 1, "equipment", {
            "minecraft:wearable": {"slot": wear, "protection": prot},
            "minecraft:durability": {"max_durability": dura},
            "minecraft:enchantable": {"slot": ench, "value": 8+tier},
            "minecraft:repairable": {"repair_items": [{"items": [f"sc:{key}_gem"], "repair_amount": 30*tier}]},
        }))

# Extra decorative and machine blocks.
EXTRAS = [
    ("relay_coil", "Relay Coil", "block", 4),
    ("capacitor_bank", "Capacitor Bank", "block", 2),
    ("rune_altar", "Rune Altar", "brick", 7),
    ("signal_pylon", "Signal Pylon", "lamp", 12),
    ("void_grate", "Void Grate", "glass", 0),
    ("star_tile", "Star Tile", "brick", 0),
    ("ion_vent", "Ion Vent", "block", 3),
    ("phase_pane_block", "Phase Pane Block", "glass", 1),
    ("memory_lattice", "Memory Lattice", "glass", 5),
    ("gravity_plate", "Gravity Plate", "block", 0),
    ("echo_stone", "Echo Stone", "ore", 0),
    ("pulse_brick", "Pulse Brick", "brick", 1),
    ("aurora_glass", "Aurora Glass", "glass", 6),
    ("scrap_plating", "Scrap Plating", "block", 0),
    ("gilded_circuit", "Gilded Circuit", "block", 2),
    ("null_lamp", "Null Lamp", "lamp", 15),
    ("helix_pillar", "Helix Pillar", "brick", 0),
    ("comet_crate", "Comet Crate", "block", 0),
    ("filament_mesh", "Filament Mesh", "glass", 0),
    ("ward_stone", "Ward Stone", "ore", 8),
]
for key, title, kind, light in EXTRAS:
    BLOCKS.append((f"sc:{key}", title, kind, light, 1.8, "construction"))

SPECIALS = [
    ("quest_codex", "Stellar Codex", "book", {"minecraft:glint": True}),
    ("repair_gel", "Repair Gel", "misc", {}),
    ("node_key", "Node Key", "misc", {"minecraft:glint": True}),
    ("aether_apple", "Aether Apple", "food", {
        "minecraft:food": {"nutrition": 6, "saturation_modifier": 0.8, "can_always_eat": True},
        "minecraft:use_animation": "eat",
        "minecraft:use_modifiers": {"use_duration": 1.6, "movement_modifier": 0.4},
    }),
    ("hover_boots", "Hover Boots", "boots", {
        "minecraft:wearable": {"slot": "slot.armor.feet", "protection": 3},
        "minecraft:durability": {"max_durability": 380},
        "minecraft:enchantable": {"slot": "armor_feet", "value": 18},
        "minecraft:glint": True,
    }),
    ("arc_wand", "Arc Wand", "wand", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 420},
        "minecraft:damage": 7, "minecraft:glint": True,
        "minecraft:cooldown": {"category": "sc_wand", "duration": 0.6},
    }),
    ("frost_wand", "Frost Wand", "wand", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 360},
        "minecraft:damage": 5, "minecraft:cooldown": {"category": "sc_wand", "duration": 0.8},
    }),
    ("solar_wand", "Solar Wand", "wand", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 360},
        "minecraft:damage": 6, "minecraft:cooldown": {"category": "sc_wand", "duration": 0.8},
    }),
    ("grave_wand", "Grave Wand", "wand", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 300},
        "minecraft:damage": 8, "minecraft:cooldown": {"category": "sc_wand", "duration": 1.0},
    }),
    ("pulse_charm", "Pulse Charm", "misc", {}),
    ("ward_charm", "Ward Charm", "misc", {}),
    ("haste_charm", "Haste Charm", "misc", {}),
    ("glow_charm", "Glow Charm", "misc", {}),
    ("leap_charm", "Leap Charm", "misc", {}),
    ("feast_charm", "Feast Charm", "misc", {}),
    ("phase_sword", "Phase Sword", "sword", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 650},
        "minecraft:damage": 8,
        "minecraft:enchantable": {"slot": "sword", "value": 14},
    }),
    ("phase_pickaxe", "Phase Pickaxe", "pick", {
        "minecraft:hand_equipped": True, "minecraft:durability": {"max_durability": 900},
        "minecraft:damage": 5,
        "minecraft:enchantable": {"slot": "pickaxe", "value": 14},
        "minecraft:digger": {"use_efficiency": True, "destroy_speeds": [
            {"speed": 9, "block": {"tags": "q.any_tag('minecraft:is_pickaxe_item_destructible')"}},
            {"speed": 12, "block": "sc:shard_ore"},
        ]},
    }),
    ("beacon_seed", "Beacon Seed", "misc", {}),
    ("orbit_map", "Orbit Map", "book", {}),
    ("broken_relay", "Broken Relay", "misc", {}),
    ("charged_cell", "Charged Cell", "misc", {}),
    ("rune_ink", "Rune Ink", "misc", {}),
    ("silk_spool", "Silk Spool", "misc", {}),
    ("ion_battery", "Ion Battery", "misc", {}),
    ("comet_chip", "Comet Chip", "misc", {}),
    ("star_thread", "Star Thread", "misc", {}),
    ("null_flask", "Null Flask", "misc", {}),
    ("echo_bell", "Echo Bell", "misc", {}),
]
for key, title, kind, extra in SPECIALS:
    stack = 1 if kind in ("wand", "sword", "pick", "boots", "book") else (16 if kind == "food" else 64)
    cat = "equipment" if kind in ("wand", "sword", "pick", "boots") else "items"
    if kind == "food":
        cat = "nature"
    ITEMS.append((f"sc:{key}", title, kind, stack, cat, extra))

MOBS = [
    ("circuit_wisp", "Circuit Wisp", 16, 4, 0.28, 0.6, 1.1, True, True, "geometry.allay", 12),
    ("forge_sentinel", "Forge Sentinel", 50, 8, 0.22, 0.9, 2.1, True, False, "geometry.iron_golem", 3),
    ("lumen_moth", "Lumen Moth", 8, 1, 0.22, 0.6, 0.5, False, True, "geometry.phantom", 10),
    ("shard_crawler", "Shard Crawler", 14, 3, 0.26, 0.8, 0.5, True, False, "geometry.silverfish", 10),
    ("rune_stalker", "Rune Stalker", 24, 5, 0.3, 0.6, 1.8, True, False, "geometry.zombie", 8),
    ("plasma_bat", "Plasma Bat", 10, 3, 0.3, 0.5, 0.8, True, True, "geometry.bat", 12),
    ("node_guardian", "Node Guardian", 70, 9, 0.2, 1.0, 2.2, True, False, "geometry.iron_golem", 2),
    ("dust_wraith", "Dust Wraith", 18, 4, 0.24, 0.6, 1.9, True, False, "geometry.creeper", 7),
    ("coil_serpent", "Coil Serpent", 22, 5, 0.28, 0.7, 0.5, True, False, "geometry.silverfish", 6),
    ("prism_beetle", "Prism Beetle", 20, 4, 0.2, 0.9, 0.6, True, False, "geometry.spider", 7),
    ("orbit_drone", "Orbit Drone", 28, 6, 0.26, 0.7, 1.2, True, True, "geometry.allay", 5),
    ("core_titan", "Core Titan", 120, 12, 0.18, 1.2, 2.6, True, False, "geometry.iron_golem", 1),
    ("filament_leech", "Filament Leech", 12, 3, 0.25, 0.5, 0.4, True, False, "geometry.silverfish", 9),
    ("aurora_sprite", "Aurora Sprite", 15, 3, 0.27, 0.5, 1.0, False, True, "geometry.allay", 8),
    ("scrap_golem", "Scrap Golem", 40, 7, 0.2, 0.9, 1.9, True, False, "geometry.iron_golem", 4),
    ("comet_hound", "Comet Hound", 26, 6, 0.32, 0.7, 0.9, True, False, "geometry.wolf", 6),
    ("void_moth", "Void Moth", 18, 4, 0.24, 0.8, 0.4, True, True, "geometry.phantom", 6),
    ("helix_sentry", "Helix Sentry", 36, 6, 0.22, 0.6, 1.7, True, False, "geometry.zombie", 4),
]

# --- write blocks
terrain = {}
for ident, title, kind, light, seconds, cat in BLOCKS:
    tex = ident.split(":")[1]
    block_tex(tex, kind if kind in ("ore", "lamp", "glass", "brick") else "block")
    terrain[f"sc_{tex}"] = {"textures": f"textures/blocks/{tex}"}
    comps = {
        "minecraft:destructible_by_mining": {"seconds_to_destroy": seconds},
        "minecraft:destructible_by_explosion": {"explosion_resistance": 3},
        "minecraft:map_color": "#77CCFF",
        "minecraft:material_instances": {"*": {"texture": f"sc_{tex}", "render_method": "opaque" if kind != "glass" else "alpha_test", "face_dimming": True}},
    }
    if light:
        comps["minecraft:light_emission"] = light
    if kind == "ore":
        comps["minecraft:loot"] = f"loot_tables/blocks/{tex}.json"
        dump(os.path.join(BP, "loot_tables", "blocks", f"{tex}.json"), {
            "format_version": "1.21.0",
            "minecraft:loot": {"pools": [{"rolls": 1, "entries": [{
                "type": "item",
                "name": f"sc:{tex.replace('_ore','')}_grit" if tex.endswith("_ore") else "sc:echo_bell",
                "functions": [{"function": "set_count", "count": {"min": 1, "max": 3}}, {"function": "explosion_decay"}],
            }]}]},
        })
    dump(os.path.join(BP, "blocks", f"{tex}.json"), {
        "format_version": "1.21.40",
        "minecraft:block": {
            "description": {"identifier": ident, "menu_category": {"category": cat}},
            "components": comps,
        },
    })

# fix ore loot to matching grit. echo_stone and ward_stone special.
for ident, title, kind, light, seconds, cat in BLOCKS:
    if kind != "ore":
        continue
    tex = ident.split(":")[1]
    if tex.endswith("_ore"):
        drop = f"sc:{tex[:-4]}_grit"
    elif tex == "echo_stone":
        drop = "sc:echo_bell"
    else:
        drop = "sc:rune_ink"
    dump(os.path.join(BP, "loot_tables", "blocks", f"{tex}.json"), {
        "format_version": "1.21.0",
        "minecraft:loot": {"pools": [{"rolls": 1, "entries": [{
            "type": "item", "name": drop, "weight": 1,
            "functions": [{"function": "set_count", "count": {"min": 1, "max": 3}}, {"function": "explosion_decay"}],
        }]}]},
    })

# ore worldgen for the seven tier ores only
for key, title, tier in TIERS:
    dump(os.path.join(BP, "features", f"{key}_ore_feature.json"), {
        "format_version": "1.13.0",
        "minecraft:ore_feature": {
            "description": {"identifier": f"sc:{key}_ore_feature"},
            "count": 4 + tier,
            "places_block": f"sc:{key}_ore",
            "replace_rules": [{"places_block": f"sc:{key}_ore", "may_replace": ["minecraft:stone", "minecraft:deepslate"]}],
        },
    })
    dump(os.path.join(BP, "feature_rules", f"{key}_ore_rule.json"), {
        "format_version": "1.13.0",
        "minecraft:feature_rules": {
            "description": {"identifier": f"sc:{key}_ore_rule", "places_feature": f"sc:{key}_ore_feature"},
            "conditions": {
                "placement_pass": "underground_pass",
                "minecraft:biome_filter": [{"test": "has_biome_tag", "operator": "==", "value": "overworld"}],
            },
            "distribution": {
                "iterations": max(2, 10 - tier),
                "coordinate_eval_order": "zyx",
                "x": {"distribution": "uniform", "extent": [0, 16]},
                "y": {"distribution": "uniform", "extent": [-60 + tier * 4, 48 - tier * 6]},
                "z": {"distribution": "uniform", "extent": [0, 16]},
            },
        },
    })

item_tex_map = {}
lang_lines = [
    "pack.name=Stellar Circuit",
    "pack.description=A large fantasy-tech Bedrock add-on. Pre-release.",
]
for ident, title, kind, stack, cat, extra in ITEMS:
    tex = ident.split(":")[1]
    item_tex(tex, kind if kind in ("gem","dust","sword","pick","axe","shovel","hoe","helm","chest","legs","boots","food","wand","book") else "misc")
    item_tex_map[f"sc_{tex}"] = {"textures": f"textures/items/{tex}"}
    comps = {
        "minecraft:icon": f"sc_{tex}",
        "minecraft:max_stack_size": stack,
        "minecraft:display_name": {"value": f"item.{ident}"},
    }
    comps.update(extra)
    if stack == 1 and "minecraft:hand_equipped" not in comps and kind in ("sword","pick","axe","shovel","hoe","wand"):
        comps["minecraft:hand_equipped"] = True
    dump(os.path.join(BP, "items", f"{tex}.json"), {
        "format_version": "1.21.30",
        "minecraft:item": {
            "description": {"identifier": ident, "menu_category": {"category": cat}},
            "components": comps,
        },
    })
    lang_lines.append(f"item.{ident}.name={title}")

for ident, title, kind, light, seconds, cat in BLOCKS:
    lang_lines.append(f"tile.{ident}.name={title}")

# recipes
def shaped(name, pattern, key, result, count=1):
    dump(os.path.join(BP, "recipes", f"{name}.json"), {
        "format_version": "1.20.10",
        "minecraft:recipe_shaped": {
            "description": {"identifier": f"sc:{name}"},
            "tags": ["crafting_table"],
            "pattern": pattern,
            "key": key,
            "result": {"item": result, "count": count},
        },
    })

for key, title, tier in TIERS:
    G = f"sc:{key}_gem"
    R = f"sc:{key}_grit"
    shaped(f"{key}_gem", ["RR", "RR"], {"R": {"item": R}}, G)
    shaped(f"{key}_grit_from_gem", ["G"], {"G": {"item": G}}, R, 4)
    shaped(f"{key}_block", ["GGG", "GGG", "GGG"], {"G": {"item": G}}, f"sc:{key}_block")
    shaped(f"{key}_from_block", ["B"], {"B": {"item": f"sc:{key}_block"}}, G, 9)
    shaped(f"{key}_bricks", ["GG", "GG"], {"G": {"item": G}}, f"sc:{key}_bricks", 4)
    shaped(f"{key}_lamp", [" G ", "GTG", " G "], {"G": {"item": G}, "T": {"item": "minecraft:torch"}}, f"sc:{key}_lamp")
    shaped(f"{key}_glass", ["GGG", "G G", "GGG"], {"G": {"item": R}}, f"sc:{key}_glass", 8)
    shaped(f"{key}_sword", ["G", "G", "S"], {"G": {"item": G}, "S": {"item": "minecraft:stick"}}, f"sc:{key}_sword")
    shaped(f"{key}_pickaxe", ["GGG", " S ", " S "], {"G": {"item": G}, "S": {"item": "minecraft:stick"}}, f"sc:{key}_pickaxe")
    shaped(f"{key}_axe", ["GG", "GS", " S"], {"G": {"item": G}, "S": {"item": "minecraft:stick"}}, f"sc:{key}_axe")
    shaped(f"{key}_shovel", ["G", "S", "S"], {"G": {"item": G}, "S": {"item": "minecraft:stick"}}, f"sc:{key}_shovel")
    shaped(f"{key}_hoe", ["GG", " S", " S"], {"G": {"item": G}, "S": {"item": "minecraft:stick"}}, f"sc:{key}_hoe")
    shaped(f"{key}_helmet", ["GGG", "G G"], {"G": {"item": G}}, f"sc:{key}_helmet")
    shaped(f"{key}_chestplate", ["G G", "GGG", "GGG"], {"G": {"item": G}}, f"sc:{key}_chestplate")
    shaped(f"{key}_leggings", ["GGG", "G G", "G G"], {"G": {"item": G}}, f"sc:{key}_leggings")
    shaped(f"{key}_boots", ["G G", "G G"], {"G": {"item": G}}, f"sc:{key}_boots")
    shaped(f"{key}_ration", ["R", "A"], {"R": {"item": R}, "A": {"item": "minecraft:bread"}}, f"sc:{key}_ration")
    if tier > 1:
        prev = TIERS[tier-2][0]
        shaped(f"{key}_upgrade", ["PPP", "PGP", "PPP"], {"P": {"item": f"sc:{prev}_gem"}, "G": {"item": "minecraft:gold_ingot"}}, G)

shaped("repair_gel", ["RRR", "RSR", "RRR"], {"R": {"item": "sc:dust_grit"}, "S": {"item": "minecraft:slime_ball"}}, "sc:repair_gel", 2)
shaped("aether_apple", [" R ", "RAR", " R "], {"R": {"item": "sc:shard_grit"}, "A": {"item": "minecraft:apple"}}, "sc:aether_apple")
shaped("arc_wand", ["  G", " R ", "S  "], {"G": {"item": "sc:circuit_gem"}, "R": {"item": "sc:shard_grit"}, "S": {"item": "minecraft:stick"}}, "sc:arc_wand")
shaped("frost_wand", ["  G", " R ", "S  "], {"G": {"item": "sc:lumen_gem"}, "R": {"item": "minecraft:ice"}, "S": {"item": "minecraft:stick"}}, "sc:frost_wand")
shaped("solar_wand", ["  G", " R ", "S  "], {"G": {"item": "sc:prism_gem"}, "R": {"item": "minecraft:blaze_powder"}, "S": {"item": "minecraft:stick"}}, "sc:solar_wand")
shaped("grave_wand", ["  G", " R ", "S  "], {"G": {"item": "sc:orbit_gem"}, "R": {"item": "minecraft:bone"}, "S": {"item": "minecraft:stick"}}, "sc:grave_wand")
shaped("hover_boots", ["L L", "S S"], {"L": {"item": "sc:lumen_gem"}, "S": {"item": "sc:shard_gem"}}, "sc:hover_boots")
shaped("phase_sword", [" C ", " C ", " S "], {"C": {"item": "sc:circuit_gem"}, "S": {"item": "minecraft:stick"}}, "sc:phase_sword")
shaped("phase_pickaxe", ["CCC", " S ", " S "], {"C": {"item": "sc:circuit_gem"}, "S": {"item": "minecraft:stick"}}, "sc:phase_pickaxe")
shaped("quest_codex", ["B", "S"], {"B": {"item": "minecraft:book"}, "S": {"item": "sc:shard_gem"}}, "sc:quest_codex")
shaped("node_key", ["  C", " S ", "S  "], {"C": {"item": "sc:circuit_gem"}, "S": {"item": "sc:shard_gem"}}, "sc:node_key")
for charm, gem in (
    ("pulse_charm", "sc:dust_gem"),
    ("ward_charm", "sc:lumen_gem"),
    ("haste_charm", "sc:circuit_gem"),
    ("glow_charm", "sc:prism_gem"),
    ("leap_charm", "sc:orbit_gem"),
    ("feast_charm", "sc:titan_gem"),
):
    shaped(charm, ["G", "I"], {"G": {"item": gem}, "I": {"item": "minecraft:iron_nugget"}}, f"sc:{charm}")
shaped("relay_coil", ["I", "R", "I"], {"I": {"item": "minecraft:iron_ingot"}, "R": {"item": "sc:circuit_gem"}}, "sc:relay_coil")
shaped("capacitor_bank", ["R", "C", "R"], {"R": {"item": "minecraft:redstone"}, "C": {"item": "sc:circuit_block"}}, "sc:capacitor_bank")
shaped("rune_altar", ["SSS", "WBW", "WWW"], {"S": {"item": "sc:shard_gem"}, "W": {"item": "sc:ward_stone"}, "B": {"item": "minecraft:brewing_stand"}}, "sc:rune_altar")
shaped("signal_pylon", ["L", "I", "I"], {"L": {"item": "sc:lumen_lamp"}, "I": {"item": "minecraft:iron_ingot"}}, "sc:signal_pylon")
shaped("null_lamp", ["G", "O", "G"], {"G": {"item": "sc:orbit_glass"}, "O": {"item": "sc:orbit_lamp"}}, "sc:null_lamp", 2)
shaped("charged_cell", [" R ", "RCR", " R "], {"R": {"item": "minecraft:redstone"}, "C": {"item": "sc:circuit_grit"}}, "sc:charged_cell")
shaped("ion_battery", ["C", "G", "C"], {"C": {"item": "sc:charged_cell"}, "G": {"item": "minecraft:gold_ingot"}}, "sc:ion_battery")
shaped("silk_spool", ["SSS", "S S", "SSS"], {"S": {"item": "sc:star_thread"}}, "sc:silk_spool")
shaped("star_thread", ["S", "S"], {"S": {"item": "minecraft:string"}}, "sc:star_thread", 2)
shaped("comet_chip", ["G", "Q"], {"G": {"item": "sc:prism_grit"}, "Q": {"item": "minecraft:quartz"}}, "sc:comet_chip")
shaped("rune_ink", ["G", "B"], {"G": {"item": "sc:shard_grit"}, "B": {"item": "minecraft:ink_sac"}}, "sc:rune_ink", 4)
shaped("orbit_map", ["P", "M"], {"P": {"item": "sc:orbit_gem"}, "M": {"item": "minecraft:map"}}, "sc:orbit_map")
shaped("beacon_seed", ["G", "B"], {"G": {"item": "sc:titan_gem"}, "B": {"item": "minecraft:beacon"}}, "sc:beacon_seed")
shaped("echo_bell", ["I", "G"], {"I": {"item": "minecraft:iron_nugget"}, "G": {"item": "sc:lumen_grit"}}, "sc:echo_bell")
shaped("null_flask", ["G", "B"], {"G": {"item": "sc:orbit_glass"}, "B": {"item": "minecraft:glass_bottle"}}, "sc:null_flask")
shaped("broken_relay", ["I", "R"], {"I": {"item": "minecraft:iron_nugget"}, "R": {"item": "minecraft:redstone"}}, "sc:broken_relay")

# mobs
for ident, title, hp, dmg, speed, w, h, hostile, fly, geo, weight in MOBS:
    entity_tex(ident)
    families = ["monster", "mob", f"sc_{ident}"] if hostile else ["mob", f"sc_{ident}"]
    comps = {
        "minecraft:type_family": {"family": families},
        "minecraft:health": {"value": hp, "max": hp},
        "minecraft:collision_box": {"width": w, "height": h},
        "minecraft:movement": {"value": speed},
        "minecraft:physics": {},
        "minecraft:pushable": {"is_pushable": True, "is_pushable_by_piston": True},
        "minecraft:knockback_resistance": {"value": 0.15 if hp < 40 else 0.55},
        "minecraft:loot": {"table": f"loot_tables/entities/{ident}.json"},
        "minecraft:experience_reward": {"on_death": f"query.last_hit_by_player ? {max(2, hp//6)} : 0"},
        "minecraft:breathable": {"breathes_air": True, "suffocate_time": 0},
        "minecraft:despawn": {"despawn_from_distance": {}},
        "minecraft:behavior.look_at_player": {"priority": 7, "look_distance": 8},
        "minecraft:behavior.random_look_around": {"priority": 8},
    }
    if fly:
        comps["minecraft:can_fly"] = {}
        comps["minecraft:navigation.float"] = {"can_path_over_water": True}
        comps["minecraft:movement.basic"] = {}
        comps["minecraft:behavior.float_wander"] = {"priority": 5, "xz_dist": 8, "y_dist": 4, "y_offset": 1}
    else:
        comps["minecraft:navigation.walk"] = {"can_path_over_water": True, "avoid_water": True}
        comps["minecraft:movement.basic"] = {}
        comps["minecraft:jump.static"] = {}
        comps["minecraft:behavior.random_stroll"] = {"priority": 6, "speed_multiplier": 0.8}
        comps["minecraft:behavior.float"] = {"priority": 0}
    if hostile:
        comps["minecraft:attack"] = {"damage": dmg}
        comps["minecraft:behavior.nearest_attackable_target"] = {
            "priority": 2, "must_see": True, "reselect_targets": True, "within_radius": 16,
            "entity_types": [{"filters": {"test": "is_family", "subject": "other", "value": "player"}, "max_dist": 16}],
        }
        comps["minecraft:behavior.hurt_by_target"] = {"priority": 1}
        comps["minecraft:behavior.melee_attack"] = {"priority": 3, "speed_multiplier": 1.1, "track_target": True}
    else:
        comps["minecraft:behavior.avoid_mob_type"] = {
            "priority": 2,
            "entity_types": [{"filters": {"test": "is_family", "subject": "other", "value": "player"}, "max_dist": 8, "sprint_speed_multiplier": 1.3}],
        }
    dump(os.path.join(BP, "entities", f"{ident}.json"), {
        "format_version": "1.21.50",
        "minecraft:entity": {
            "description": {"identifier": f"sc:{ident}", "is_spawnable": True, "is_summonable": True, "is_experimental": False},
            "components": comps,
        },
    })
    dump(os.path.join(BP, "spawn_rules", f"{ident}.json"), {
        "format_version": "1.8.0",
        "minecraft:spawn_rules": {
            "description": {"identifier": f"sc:{ident}", "population_control": "monster" if hostile else "ambient"},
            "conditions": [{
                "minecraft:spawns_on_surface": {},
                "minecraft:spawns_underground": {},
                "minecraft:brightness_filter": {"min": 0, "max": 7 if hostile else 15, "adjust_for_weather": True},
                "minecraft:weight": {"default": weight},
                "minecraft:herd": {"min_size": 1, "max_size": 2 if hp < 60 else 1},
                "minecraft:biome_filter": {"test": "has_biome_tag", "operator": "==", "value": "overworld"},
            }],
        },
    })
    # loot rotates through materials
    tier_key = TIERS[min(len(TIERS)-1, hp // 18)][0]
    dump(os.path.join(BP, "loot_tables", "entities", f"{ident}.json"), {
        "format_version": "1.21.0",
        "minecraft:loot": {"pools": [
            {"rolls": 1, "entries": [{"type": "item", "name": f"sc:{tier_key}_grit", "functions": [
                {"function": "set_count", "count": {"min": 1, "max": 2}},
                {"function": "looting_enchant", "count": {"min": 0, "max": 1}},
            ]}]},
            {"rolls": 1, "conditions": [{"condition": "random_chance", "chance": 0.25}], "entries": [
                {"type": "item", "name": f"sc:{tier_key}_gem", "functions": [{"function": "set_count", "count": 1}]}
            ]},
        ]},
    })
    dump(os.path.join(RP, "entity", f"{ident}.entity.json"), {
        "format_version": "1.10.0",
        "minecraft:client_entity": {
            "description": {
                "identifier": f"sc:{ident}",
                "materials": {"default": "entity_alphatest"},
                "textures": {"default": f"textures/entity/{ident}"},
                "geometry": {"default": geo},
                "render_controllers": ["controller.render.default"],
                "spawn_egg": {"base_color": "#3DE0FF", "overlay_color": "#7A5CFF"},
            }
        },
    })
    lang_lines.append(f"entity.sc:{ident}.name={title}")
    lang_lines.append(f"item.spawn_egg.entity.sc:{ident}.name={title} Spawn Egg")

dump(os.path.join(RP, "textures", "terrain_texture.json"), {
    "resource_pack_name": "stellar_circuit",
    "texture_name": "atlas.terrain",
    "texture_data": terrain,
})
dump(os.path.join(RP, "textures", "item_texture.json"), {
    "resource_pack_name": "stellar_circuit",
    "texture_name": "atlas.items",
    "texture_data": item_tex_map,
})
lang = "\n".join(lang_lines) + "\n"
dump(os.path.join(RP, "texts", "en_US.lang"), lang)
dump(os.path.join(BP, "texts", "en_US.lang"), lang)
dump(os.path.join(RP, "texts", "languages.json"), ["en_US"])
dump(os.path.join(BP, "texts", "languages.json"), ["en_US"])

# script: 16 quests + charm / food / armor effects
rations = [f"sc:{k}_ration" for k, _, _ in TIERS]
script = r'''import { world, system, EquipmentSlot, EntityDamageCause } from "@minecraft/server";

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
    if (feet && (feet.typeId === "sc:hover_boots" || feet.typeId.endsWith("_boots") && feet.typeId.startsWith("sc:orbit"))) {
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
'''
# fix a syntax issue I may have introduced with operator precedence comment - check the boots line
script = script.replace(
    'if (feet && (feet.typeId === "sc:hover_boots" || feet.typeId.endsWith("_boots") && feet.typeId.startsWith("sc:orbit"))) {',
    'if (feet && (feet.typeId === "sc:hover_boots" || (feet.typeId.endsWith("_boots") && feet.typeId.startsWith("sc:orbit")))) {',
)
dump(os.path.join(BP, "scripts", "main.js"), script)

readme = f"""# Stellar Circuit

Fantasy runes mixed with orbital scrap, for Minecraft Bedrock. This is a **0.2.0 pre-release**. Models are still reused from vanilla mobs, and textures are generated pixels. The goal of this build is volume: a long craft ladder, many mobs, and a 16-step quest.

## Counts

- Blocks: {len(BLOCKS)}
- Items: {len(ITEMS)}
- Mobs: {len(MOBS)}
- Registered content (blocks + items + mobs): {len(BLOCKS)+len(ITEMS)+len(MOBS)}

Recipes, loot tables, and ore features sit on top of that.

## Install

1. Import `StellarCircuit.mcaddon`.
2. Enable **Stellar Circuit Behavior** and **Stellar Circuit Resources** on the world.
3. Turn on the **Beta APIs** experiment. Quests, wands, charms, rations, and hover boots need it.
4. Minecraft 1.21.50 or newer. Ores appear only in newly generated chunks.

## What you get

Seven material tiers, weak to strong: Dust, Shard, Lumen, Circuit, Prism, Orbit, Titan. Each tier has ore, storage block, bricks, lamp, glass, gem, grit, ration, and a full tool and armor set.

Extra machines and decor: relay coils, capacitor banks, a rune altar, signal pylons, ward stone, null lamps, and more.

Eighteen mobs, from Circuit Wisps up to the rare Core Titan. Nights in new areas get crowded.

Four wands (arc, frost, solar, grave), six inventory charms, hover boots, and the Stellar Codex.

## Quest chain

Sixteen steps. The codex prints the current one. Progress is collecting, crafting, placing, eating, landing a wand hit, and killing specific mobs. It does not replace vanilla advancement.

## Still unfinished

- No custom geometry or sounds.
- No trading, structures, or dimensions.
- Some flying mobs use simple float AI.
- Balance is flat on purpose so the ladder is readable.
"""
dump(os.path.join(ROOT, "README.md"), readme)
print("blocks", len(BLOCKS), "items", len(ITEMS), "mobs", len(MOBS), "total", len(BLOCKS)+len(ITEMS)+len(MOBS))
