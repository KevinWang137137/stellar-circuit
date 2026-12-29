import { world, system, EquipmentSlot, EntityDamageCause, ItemStack, EntityComponentTypes, InputButton, ButtonState } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import { ARCANE_QUESTS, initializeArcaneMagic } from "./arcane_magic.js";

const QUESTS = [[0,"have","sc:dust_grit",8,"Collect 8 Dust Grit.","Dust tier"],[1,"have","sc:dust_grit",32,"Collect 32 Dust Grit.","Dust tier"],[2,"have","sc:dust_grit",64,"Collect 64 Dust Grit.","Dust tier"],[393,"have","sc:dust_grit",4,"Collect 4 Dust Grit to refine your first Dust Fragments.","Dust tier"],[394,"have","sc:dust_fragment",1,"Compress 4 Dust Grit into a Dust Fragment.","Dust tier"],[395,"have","sc:dust_workbench",1,"Craft your first Dust Workbench from 4 Dust Fragments.","Dust tier"],[3,"have","sc:dust_gem",1,"Craft a Dust Gem.","Dust tier"],[4,"have","sc:dust_gem",4,"Have 4 Dust Gems at once.","Dust tier"],[5,"have","sc:dust_gem",9,"Have 9 Dust Gems at once.","Dust tier"],[6,"have","sc:dust_block",1,"Craft a Block of Dust.","Dust tier"],[7,"have","sc:dust_block",8,"Have 8 Blocks of Dust.","Dust tier"],[8,"have","sc:dust_bricks",16,"Craft 16 Dust Bricks.","Dust tier"],[9,"have","sc:dust_bricks",64,"Have 64 Dust Bricks.","Dust tier"],[10,"have","sc:dust_lamp",4,"Craft 4 Dust Lamps.","Dust tier"],[11,"have","sc:dust_glass",8,"Craft 8 Dust Glass.","Dust tier"],[12,"have","sc:dust_ration",4,"Craft 4 Dust Rations.","Dust tier"],[13,"have","sc:dust_sword",1,"Craft a Dust Sword.","Dust tier"],[14,"have","sc:dust_pickaxe",1,"Craft a Dust Pickaxe.","Dust tier"],[15,"have","sc:dust_axe",1,"Craft a Dust Axe.","Dust tier"],[16,"have","sc:dust_shovel",1,"Craft a Dust Shovel.","Dust tier"],[17,"have","sc:dust_hoe",1,"Craft a Dust Hoe.","Dust tier"],[18,"have","sc:dust_helmet",1,"Craft a Dust Helmet.","Dust tier"],[19,"have","sc:dust_chestplate",1,"Craft a Dust Chestplate.","Dust tier"],[20,"have","sc:dust_leggings",1,"Craft a Dust Leggings.","Dust tier"],[21,"have","sc:dust_boots",1,"Craft a Dust Boots.","Dust tier"],[22,"have_all","sc:dust_helmet,sc:dust_chestplate,sc:dust_leggings,sc:dust_boots",1,"Own a full set of Dust armor at the same time.","Dust tier"],[23,"eat","sc:dust_ration",1,"Eat a Dust Ration.","Dust tier"],[24,"eat","sc:dust_ration",5,"Eat 5 Dust Rations.","Dust tier"],[25,"place","sc:dust_bricks",16,"Place 16 Dust Bricks.","Dust tier"],[26,"place","sc:dust_bricks",64,"Place 64 Dust Bricks.","Dust tier"],[27,"place","sc:dust_lamp",8,"Place 8 Dust Lamps.","Dust tier"],[28,"place","sc:dust_block",8,"Place 8 Blocks of Dust.","Dust tier"],[29,"place","sc:dust_glass",16,"Place 16 Dust Glass.","Dust tier"],[30,"have","sc:shard_grit",8,"Collect 8 Shard Grit.","Shard tier"],[31,"have","sc:shard_grit",32,"Collect 32 Shard Grit.","Shard tier"],[32,"have","sc:shard_grit",64,"Collect 64 Shard Grit.","Shard tier"],[33,"have","sc:shard_gem",1,"Craft a Shard Gem.","Shard tier"],[34,"have","sc:shard_gem",4,"Have 4 Shard Gems at once.","Shard tier"],[35,"have","sc:shard_gem",9,"Have 9 Shard Gems at once.","Shard tier"],[36,"have","sc:shard_block",1,"Craft a Block of Shard.","Shard tier"],[37,"have","sc:shard_block",8,"Have 8 Blocks of Shard.","Shard tier"],[38,"have","sc:shard_bricks",16,"Craft 16 Shard Bricks.","Shard tier"],[39,"have","sc:shard_bricks",64,"Have 64 Shard Bricks.","Shard tier"],[40,"have","sc:shard_lamp",4,"Craft 4 Shard Lamps.","Shard tier"],[41,"have","sc:shard_glass",8,"Craft 8 Shard Glass.","Shard tier"],[42,"have","sc:shard_ration",4,"Craft 4 Shard Rations.","Shard tier"],[43,"have","sc:shard_sword",1,"Craft a Shard Sword.","Shard tier"],[44,"have","sc:shard_pickaxe",1,"Craft a Shard Pickaxe.","Shard tier"],[45,"have","sc:shard_axe",1,"Craft a Shard Axe.","Shard tier"],[46,"have","sc:shard_shovel",1,"Craft a Shard Shovel.","Shard tier"],[47,"have","sc:shard_hoe",1,"Craft a Shard Hoe.","Shard tier"],[48,"have","sc:shard_helmet",1,"Craft a Shard Helmet.","Shard tier"],[49,"have","sc:shard_chestplate",1,"Craft a Shard Chestplate.","Shard tier"],[50,"have","sc:shard_leggings",1,"Craft a Shard Leggings.","Shard tier"],[51,"have","sc:shard_boots",1,"Craft a Shard Boots.","Shard tier"],[52,"have_all","sc:shard_helmet,sc:shard_chestplate,sc:shard_leggings,sc:shard_boots",1,"Own a full set of Shard armor at the same time.","Shard tier"],[53,"eat","sc:shard_ration",1,"Eat a Shard Ration.","Shard tier"],[54,"eat","sc:shard_ration",5,"Eat 5 Shard Rations.","Shard tier"],[55,"place","sc:shard_bricks",16,"Place 16 Shard Bricks.","Shard tier"],[56,"place","sc:shard_bricks",64,"Place 64 Shard Bricks.","Shard tier"],[57,"place","sc:shard_lamp",8,"Place 8 Shard Lamps.","Shard tier"],[58,"place","sc:shard_block",8,"Place 8 Blocks of Shard.","Shard tier"],[59,"place","sc:shard_glass",16,"Place 16 Shard Glass.","Shard tier"],[60,"have","sc:lumen_grit",8,"Collect 8 Lumen Grit.","Lumen tier"],[61,"have","sc:lumen_grit",32,"Collect 32 Lumen Grit.","Lumen tier"],[62,"have","sc:lumen_grit",64,"Collect 64 Lumen Grit.","Lumen tier"],[63,"have","sc:lumen_gem",1,"Craft a Lumen Gem.","Lumen tier"],[64,"have","sc:lumen_gem",4,"Have 4 Lumen Gems at once.","Lumen tier"],[65,"have","sc:lumen_gem",9,"Have 9 Lumen Gems at once.","Lumen tier"],[66,"have","sc:lumen_block",1,"Craft a Block of Lumen.","Lumen tier"],[67,"have","sc:lumen_block",8,"Have 8 Blocks of Lumen.","Lumen tier"],[68,"have","sc:lumen_bricks",16,"Craft 16 Lumen Bricks.","Lumen tier"],[69,"have","sc:lumen_bricks",64,"Have 64 Lumen Bricks.","Lumen tier"],[70,"have","sc:lumen_lamp",4,"Craft 4 Lumen Lamps.","Lumen tier"],[71,"have","sc:lumen_glass",8,"Craft 8 Lumen Glass.","Lumen tier"],[72,"have","sc:lumen_ration",4,"Craft 4 Lumen Rations.","Lumen tier"],[73,"have","sc:lumen_sword",1,"Craft a Lumen Sword.","Lumen tier"],[74,"have","sc:lumen_pickaxe",1,"Craft a Lumen Pickaxe.","Lumen tier"],[75,"have","sc:lumen_axe",1,"Craft a Lumen Axe.","Lumen tier"],[76,"have","sc:lumen_shovel",1,"Craft a Lumen Shovel.","Lumen tier"],[77,"have","sc:lumen_hoe",1,"Craft a Lumen Hoe.","Lumen tier"],[78,"have","sc:lumen_helmet",1,"Craft a Lumen Helmet.","Lumen tier"],[79,"have","sc:lumen_chestplate",1,"Craft a Lumen Chestplate.","Lumen tier"],[80,"have","sc:lumen_leggings",1,"Craft a Lumen Leggings.","Lumen tier"],[81,"have","sc:lumen_boots",1,"Craft a Lumen Boots.","Lumen tier"],[82,"have_all","sc:lumen_helmet,sc:lumen_chestplate,sc:lumen_leggings,sc:lumen_boots",1,"Own a full set of Lumen armor at the same time.","Lumen tier"],[83,"eat","sc:lumen_ration",1,"Eat a Lumen Ration.","Lumen tier"],[84,"eat","sc:lumen_ration",5,"Eat 5 Lumen Rations.","Lumen tier"],[85,"place","sc:lumen_bricks",16,"Place 16 Lumen Bricks.","Lumen tier"],[86,"place","sc:lumen_bricks",64,"Place 64 Lumen Bricks.","Lumen tier"],[87,"place","sc:lumen_lamp",8,"Place 8 Lumen Lamps.","Lumen tier"],[88,"place","sc:lumen_block",8,"Place 8 Blocks of Lumen.","Lumen tier"],[89,"place","sc:lumen_glass",16,"Place 16 Lumen Glass.","Lumen tier"],[90,"have","sc:circuit_grit",8,"Collect 8 Circuit Grit.","Circuit tier"],[91,"have","sc:circuit_grit",32,"Collect 32 Circuit Grit.","Circuit tier"],[92,"have","sc:circuit_grit",64,"Collect 64 Circuit Grit.","Circuit tier"],[93,"have","sc:circuit_gem",1,"Craft a Circuit Gem.","Circuit tier"],[94,"have","sc:circuit_gem",4,"Have 4 Circuit Gems at once.","Circuit tier"],[95,"have","sc:circuit_gem",9,"Have 9 Circuit Gems at once.","Circuit tier"],[96,"have","sc:circuit_block",1,"Craft a Block of Circuit.","Circuit tier"],[97,"have","sc:circuit_block",8,"Have 8 Blocks of Circuit.","Circuit tier"],[98,"have","sc:circuit_bricks",16,"Craft 16 Circuit Bricks.","Circuit tier"],[99,"have","sc:circuit_bricks",64,"Have 64 Circuit Bricks.","Circuit tier"],[100,"have","sc:circuit_lamp",4,"Craft 4 Circuit Lamps.","Circuit tier"],[101,"have","sc:circuit_glass",8,"Craft 8 Circuit Glass.","Circuit tier"],[102,"have","sc:circuit_ration",4,"Craft 4 Circuit Rations.","Circuit tier"],[103,"have","sc:circuit_sword",1,"Craft a Circuit Sword.","Circuit tier"],[104,"have","sc:circuit_pickaxe",1,"Craft a Circuit Pickaxe.","Circuit tier"],[105,"have","sc:circuit_axe",1,"Craft a Circuit Axe.","Circuit tier"],[106,"have","sc:circuit_shovel",1,"Craft a Circuit Shovel.","Circuit tier"],[107,"have","sc:circuit_hoe",1,"Craft a Circuit Hoe.","Circuit tier"],[108,"have","sc:circuit_helmet",1,"Craft a Circuit Helmet.","Circuit tier"],[109,"have","sc:circuit_chestplate",1,"Craft a Circuit Chestplate.","Circuit tier"],[110,"have","sc:circuit_leggings",1,"Craft a Circuit Leggings.","Circuit tier"],[111,"have","sc:circuit_boots",1,"Craft a Circuit Boots.","Circuit tier"],[112,"have_all","sc:circuit_helmet,sc:circuit_chestplate,sc:circuit_leggings,sc:circuit_boots",1,"Own a full set of Circuit armor at the same time.","Circuit tier"],[113,"eat","sc:circuit_ration",1,"Eat a Circuit Ration.","Circuit tier"],[114,"eat","sc:circuit_ration",5,"Eat 5 Circuit Rations.","Circuit tier"],[115,"place","sc:circuit_bricks",16,"Place 16 Circuit Bricks.","Circuit tier"],[116,"place","sc:circuit_bricks",64,"Place 64 Circuit Bricks.","Circuit tier"],[117,"place","sc:circuit_lamp",8,"Place 8 Circuit Lamps.","Circuit tier"],[118,"place","sc:circuit_block",8,"Place 8 Blocks of Circuit.","Circuit tier"],[119,"place","sc:circuit_glass",16,"Place 16 Circuit Glass.","Circuit tier"],[120,"have","sc:prism_grit",8,"Collect 8 Prism Grit.","Prism tier"],[121,"have","sc:prism_grit",32,"Collect 32 Prism Grit.","Prism tier"],[122,"have","sc:prism_grit",64,"Collect 64 Prism Grit.","Prism tier"],[123,"have","sc:prism_gem",1,"Craft a Prism Gem.","Prism tier"],[124,"have","sc:prism_gem",4,"Have 4 Prism Gems at once.","Prism tier"],[125,"have","sc:prism_gem",9,"Have 9 Prism Gems at once.","Prism tier"],[126,"have","sc:prism_block",1,"Craft a Block of Prism.","Prism tier"],[127,"have","sc:prism_block",8,"Have 8 Blocks of Prism.","Prism tier"],[128,"have","sc:prism_bricks",16,"Craft 16 Prism Bricks.","Prism tier"],[129,"have","sc:prism_bricks",64,"Have 64 Prism Bricks.","Prism tier"],[130,"have","sc:prism_lamp",4,"Craft 4 Prism Lamps.","Prism tier"],[131,"have","sc:prism_glass",8,"Craft 8 Prism Glass.","Prism tier"],[132,"have","sc:prism_ration",4,"Craft 4 Prism Rations.","Prism tier"],[133,"have","sc:prism_sword",1,"Craft a Prism Sword.","Prism tier"],[134,"have","sc:prism_pickaxe",1,"Craft a Prism Pickaxe.","Prism tier"],[135,"have","sc:prism_axe",1,"Craft a Prism Axe.","Prism tier"],[136,"have","sc:prism_shovel",1,"Craft a Prism Shovel.","Prism tier"],[137,"have","sc:prism_hoe",1,"Craft a Prism Hoe.","Prism tier"],[138,"have","sc:prism_helmet",1,"Craft a Prism Helmet.","Prism tier"],[139,"have","sc:prism_chestplate",1,"Craft a Prism Chestplate.","Prism tier"],[140,"have","sc:prism_leggings",1,"Craft a Prism Leggings.","Prism tier"],[141,"have","sc:prism_boots",1,"Craft a Prism Boots.","Prism tier"],[142,"have_all","sc:prism_helmet,sc:prism_chestplate,sc:prism_leggings,sc:prism_boots",1,"Own a full set of Prism armor at the same time.","Prism tier"],[143,"eat","sc:prism_ration",1,"Eat a Prism Ration.","Prism tier"],[144,"eat","sc:prism_ration",5,"Eat 5 Prism Rations.","Prism tier"],[145,"place","sc:prism_bricks",16,"Place 16 Prism Bricks.","Prism tier"],[146,"place","sc:prism_bricks",64,"Place 64 Prism Bricks.","Prism tier"],[147,"place","sc:prism_lamp",8,"Place 8 Prism Lamps.","Prism tier"],[148,"place","sc:prism_block",8,"Place 8 Blocks of Prism.","Prism tier"],[149,"place","sc:prism_glass",16,"Place 16 Prism Glass.","Prism tier"],[150,"have","sc:orbit_grit",8,"Collect 8 Orbit Grit.","Orbit tier"],[151,"have","sc:orbit_grit",32,"Collect 32 Orbit Grit.","Orbit tier"],[152,"have","sc:orbit_grit",64,"Collect 64 Orbit Grit.","Orbit tier"],[153,"have","sc:orbit_gem",1,"Craft a Orbit Gem.","Orbit tier"],[154,"have","sc:orbit_gem",4,"Have 4 Orbit Gems at once.","Orbit tier"],[155,"have","sc:orbit_gem",9,"Have 9 Orbit Gems at once.","Orbit tier"],[156,"have","sc:orbit_block",1,"Craft a Block of Orbit.","Orbit tier"],[157,"have","sc:orbit_block",8,"Have 8 Blocks of Orbit.","Orbit tier"],[158,"have","sc:orbit_bricks",16,"Craft 16 Orbit Bricks.","Orbit tier"],[159,"have","sc:orbit_bricks",64,"Have 64 Orbit Bricks.","Orbit tier"],[160,"have","sc:orbit_lamp",4,"Craft 4 Orbit Lamps.","Orbit tier"],[161,"have","sc:orbit_glass",8,"Craft 8 Orbit Glass.","Orbit tier"],[162,"have","sc:orbit_ration",4,"Craft 4 Orbit Rations.","Orbit tier"],[163,"have","sc:orbit_sword",1,"Craft a Orbit Sword.","Orbit tier"],[164,"have","sc:orbit_pickaxe",1,"Craft a Orbit Pickaxe.","Orbit tier"],[165,"have","sc:orbit_axe",1,"Craft a Orbit Axe.","Orbit tier"],[166,"have","sc:orbit_shovel",1,"Craft a Orbit Shovel.","Orbit tier"],[167,"have","sc:orbit_hoe",1,"Craft a Orbit Hoe.","Orbit tier"],[168,"have","sc:orbit_helmet",1,"Craft a Orbit Helmet.","Orbit tier"],[169,"have","sc:orbit_chestplate",1,"Craft a Orbit Chestplate.","Orbit tier"],[170,"have","sc:orbit_leggings",1,"Craft a Orbit Leggings.","Orbit tier"],[171,"have","sc:orbit_boots",1,"Craft a Orbit Boots.","Orbit tier"],[172,"have_all","sc:orbit_helmet,sc:orbit_chestplate,sc:orbit_leggings,sc:orbit_boots",1,"Own a full set of Orbit armor at the same time.","Orbit tier"],[173,"eat","sc:orbit_ration",1,"Eat a Orbit Ration.","Orbit tier"],[174,"eat","sc:orbit_ration",5,"Eat 5 Orbit Rations.","Orbit tier"],[175,"place","sc:orbit_bricks",16,"Place 16 Orbit Bricks.","Orbit tier"],[176,"place","sc:orbit_bricks",64,"Place 64 Orbit Bricks.","Orbit tier"],[177,"place","sc:orbit_lamp",8,"Place 8 Orbit Lamps.","Orbit tier"],[178,"place","sc:orbit_block",8,"Place 8 Blocks of Orbit.","Orbit tier"],[179,"place","sc:orbit_glass",16,"Place 16 Orbit Glass.","Orbit tier"],[180,"have","sc:titan_grit",8,"Collect 8 Titan Grit.","Titan tier"],[181,"have","sc:titan_grit",32,"Collect 32 Titan Grit.","Titan tier"],[182,"have","sc:titan_grit",64,"Collect 64 Titan Grit.","Titan tier"],[183,"have","sc:titan_gem",1,"Craft a Titan Gem.","Titan tier"],[184,"have","sc:titan_gem",4,"Have 4 Titan Gems at once.","Titan tier"],[185,"have","sc:titan_gem",9,"Have 9 Titan Gems at once.","Titan tier"],[186,"have","sc:titan_block",1,"Craft a Block of Titan.","Titan tier"],[187,"have","sc:titan_block",8,"Have 8 Blocks of Titan.","Titan tier"],[188,"have","sc:titan_bricks",16,"Craft 16 Titan Bricks.","Titan tier"],[189,"have","sc:titan_bricks",64,"Have 64 Titan Bricks.","Titan tier"],[190,"have","sc:titan_lamp",4,"Craft 4 Titan Lamps.","Titan tier"],[191,"have","sc:titan_glass",8,"Craft 8 Titan Glass.","Titan tier"],[192,"have","sc:titan_ration",4,"Craft 4 Titan Rations.","Titan tier"],[193,"have","sc:titan_sword",1,"Craft a Titan Sword.","Titan tier"],[194,"have","sc:titan_pickaxe",1,"Craft a Titan Pickaxe.","Titan tier"],[195,"have","sc:titan_axe",1,"Craft a Titan Axe.","Titan tier"],[196,"have","sc:titan_shovel",1,"Craft a Titan Shovel.","Titan tier"],[197,"have","sc:titan_hoe",1,"Craft a Titan Hoe.","Titan tier"],[198,"have","sc:titan_helmet",1,"Craft a Titan Helmet.","Titan tier"],[199,"have","sc:titan_chestplate",1,"Craft a Titan Chestplate.","Titan tier"],[200,"have","sc:titan_leggings",1,"Craft a Titan Leggings.","Titan tier"],[201,"have","sc:titan_boots",1,"Craft a Titan Boots.","Titan tier"],[202,"have_all","sc:titan_helmet,sc:titan_chestplate,sc:titan_leggings,sc:titan_boots",1,"Own a full set of Titan armor at the same time.","Titan tier"],[203,"eat","sc:titan_ration",1,"Eat a Titan Ration.","Titan tier"],[204,"eat","sc:titan_ration",5,"Eat 5 Titan Rations.","Titan tier"],[205,"place","sc:titan_bricks",16,"Place 16 Titan Bricks.","Titan tier"],[206,"place","sc:titan_bricks",64,"Place 64 Titan Bricks.","Titan tier"],[207,"place","sc:titan_lamp",8,"Place 8 Titan Lamps.","Titan tier"],[208,"place","sc:titan_block",8,"Place 8 Blocks of Titan.","Titan tier"],[209,"place","sc:titan_glass",16,"Place 16 Titan Glass.","Titan tier"],[210,"kill","sc:circuit_wisp",1,"Defeat 1 Circuit Wisps.","Hunting"],[211,"kill","sc:circuit_wisp",5,"Defeat 5 Circuit Wisps.","Hunting"],[212,"kill","sc:circuit_wisp",10,"Defeat 10 Circuit Wisps.","Hunting"],[213,"kill","sc:circuit_wisp",25,"Defeat 25 Circuit Wisps.","Hunting"],[214,"kill","sc:forge_sentinel",1,"Defeat 1 Forge Sentinels.","Hunting"],[215,"kill","sc:forge_sentinel",5,"Defeat 5 Forge Sentinels.","Hunting"],[216,"kill","sc:forge_sentinel",10,"Defeat 10 Forge Sentinels.","Hunting"],[217,"kill","sc:forge_sentinel",25,"Defeat 25 Forge Sentinels.","Hunting"],[218,"kill","sc:lumen_moth",1,"Defeat 1 Lumen Moths.","Hunting"],[219,"kill","sc:lumen_moth",5,"Defeat 5 Lumen Moths.","Hunting"],[220,"kill","sc:lumen_moth",10,"Defeat 10 Lumen Moths.","Hunting"],[221,"kill","sc:lumen_moth",25,"Defeat 25 Lumen Moths.","Hunting"],[222,"kill","sc:shard_crawler",1,"Defeat 1 Shard Crawlers.","Hunting"],[223,"kill","sc:shard_crawler",5,"Defeat 5 Shard Crawlers.","Hunting"],[224,"kill","sc:shard_crawler",10,"Defeat 10 Shard Crawlers.","Hunting"],[225,"kill","sc:shard_crawler",25,"Defeat 25 Shard Crawlers.","Hunting"],[226,"kill","sc:rune_stalker",1,"Defeat 1 Rune Stalkers.","Hunting"],[227,"kill","sc:rune_stalker",5,"Defeat 5 Rune Stalkers.","Hunting"],[228,"kill","sc:rune_stalker",10,"Defeat 10 Rune Stalkers.","Hunting"],[229,"kill","sc:rune_stalker",25,"Defeat 25 Rune Stalkers.","Hunting"],[230,"kill","sc:plasma_bat",1,"Defeat 1 Plasma Bats.","Hunting"],[231,"kill","sc:plasma_bat",5,"Defeat 5 Plasma Bats.","Hunting"],[232,"kill","sc:plasma_bat",10,"Defeat 10 Plasma Bats.","Hunting"],[233,"kill","sc:plasma_bat",25,"Defeat 25 Plasma Bats.","Hunting"],[234,"kill","sc:node_guardian",1,"Defeat 1 Node Guardians.","Hunting"],[235,"kill","sc:node_guardian",5,"Defeat 5 Node Guardians.","Hunting"],[236,"kill","sc:node_guardian",10,"Defeat 10 Node Guardians.","Hunting"],[237,"kill","sc:node_guardian",25,"Defeat 25 Node Guardians.","Hunting"],[238,"kill","sc:dust_wraith",1,"Defeat 1 Dust Wraiths.","Hunting"],[239,"kill","sc:dust_wraith",5,"Defeat 5 Dust Wraiths.","Hunting"],[240,"kill","sc:dust_wraith",10,"Defeat 10 Dust Wraiths.","Hunting"],[241,"kill","sc:dust_wraith",25,"Defeat 25 Dust Wraiths.","Hunting"],[242,"kill","sc:coil_serpent",1,"Defeat 1 Coil Serpents.","Hunting"],[243,"kill","sc:coil_serpent",5,"Defeat 5 Coil Serpents.","Hunting"],[244,"kill","sc:coil_serpent",10,"Defeat 10 Coil Serpents.","Hunting"],[245,"kill","sc:coil_serpent",25,"Defeat 25 Coil Serpents.","Hunting"],[246,"kill","sc:prism_beetle",1,"Defeat 1 Prism Beetles.","Hunting"],[247,"kill","sc:prism_beetle",5,"Defeat 5 Prism Beetles.","Hunting"],[248,"kill","sc:prism_beetle",10,"Defeat 10 Prism Beetles.","Hunting"],[249,"kill","sc:prism_beetle",25,"Defeat 25 Prism Beetles.","Hunting"],[250,"kill","sc:orbit_drone",1,"Defeat 1 Orbit Drones.","Hunting"],[251,"kill","sc:orbit_drone",5,"Defeat 5 Orbit Drones.","Hunting"],[252,"kill","sc:orbit_drone",10,"Defeat 10 Orbit Drones.","Hunting"],[253,"kill","sc:orbit_drone",25,"Defeat 25 Orbit Drones.","Hunting"],[254,"kill","sc:core_titan",1,"Defeat 1 Core Titans.","Hunting"],[255,"kill","sc:core_titan",5,"Defeat 5 Core Titans.","Hunting"],[256,"kill","sc:core_titan",10,"Defeat 10 Core Titans.","Hunting"],[257,"kill","sc:core_titan",25,"Defeat 25 Core Titans.","Hunting"],[258,"kill","sc:filament_leech",1,"Defeat 1 Filament Leeches.","Hunting"],[259,"kill","sc:filament_leech",5,"Defeat 5 Filament Leeches.","Hunting"],[260,"kill","sc:filament_leech",10,"Defeat 10 Filament Leeches.","Hunting"],[261,"kill","sc:filament_leech",25,"Defeat 25 Filament Leeches.","Hunting"],[262,"kill","sc:aurora_sprite",1,"Defeat 1 Aurora Sprites.","Hunting"],[263,"kill","sc:aurora_sprite",5,"Defeat 5 Aurora Sprites.","Hunting"],[264,"kill","sc:aurora_sprite",10,"Defeat 10 Aurora Sprites.","Hunting"],[265,"kill","sc:aurora_sprite",25,"Defeat 25 Aurora Sprites.","Hunting"],[266,"kill","sc:scrap_golem",1,"Defeat 1 Scrap Golems.","Hunting"],[267,"kill","sc:scrap_golem",5,"Defeat 5 Scrap Golems.","Hunting"],[268,"kill","sc:scrap_golem",10,"Defeat 10 Scrap Golems.","Hunting"],[269,"kill","sc:scrap_golem",25,"Defeat 25 Scrap Golems.","Hunting"],[270,"kill","sc:comet_hound",1,"Defeat 1 Comet Hounds.","Hunting"],[271,"kill","sc:comet_hound",5,"Defeat 5 Comet Hounds.","Hunting"],[272,"kill","sc:comet_hound",10,"Defeat 10 Comet Hounds.","Hunting"],[273,"kill","sc:comet_hound",25,"Defeat 25 Comet Hounds.","Hunting"],[274,"kill","sc:void_moth",1,"Defeat 1 Void Moths.","Hunting"],[275,"kill","sc:void_moth",5,"Defeat 5 Void Moths.","Hunting"],[276,"kill","sc:void_moth",10,"Defeat 10 Void Moths.","Hunting"],[277,"kill","sc:void_moth",25,"Defeat 25 Void Moths.","Hunting"],[278,"kill","sc:helix_sentry",1,"Defeat 1 Helix Sentries.","Hunting"],[279,"kill","sc:helix_sentry",5,"Defeat 5 Helix Sentries.","Hunting"],[280,"kill","sc:helix_sentry",10,"Defeat 10 Helix Sentries.","Hunting"],[281,"kill","sc:helix_sentry",25,"Defeat 25 Helix Sentries.","Hunting"],[282,"killany","sc",10,"Defeat 10 Stellar mobs of any kind.","Hunting"],[283,"killany","sc",25,"Defeat 25 Stellar mobs of any kind.","Hunting"],[284,"killany","sc",50,"Defeat 50 Stellar mobs of any kind.","Hunting"],[285,"killany","sc",100,"Defeat 100 Stellar mobs of any kind.","Hunting"],[286,"killany","sc",200,"Defeat 200 Stellar mobs of any kind.","Hunting"],[299,"have","sc:void_grate",1,"Craft Void Grates.","Machines"],[300,"place","sc:void_grate",4,"Place 4 Void Grates.","Machines"],[301,"place","sc:void_grate",16,"Place 16 Void Grates.","Machines"],[326,"have","sc:scrap_plating",1,"Craft Scrap Plating.","Machines"],[327,"place","sc:scrap_plating",4,"Place 4 Scrap Plating.","Machines"],[328,"place","sc:scrap_plating",16,"Place 16 Scrap Plating.","Machines"],[335,"have","sc:helix_pillar",1,"Craft Helix Pillars.","Machines"],[336,"place","sc:helix_pillar",4,"Place 4 Helix Pillars.","Machines"],[337,"place","sc:helix_pillar",16,"Place 16 Helix Pillars.","Machines"],[323,"have","sc:aurora_glass",1,"Craft Aurora Glass.","Machines"],[324,"place","sc:aurora_glass",4,"Place 4 Aurora Glass.","Machines"],[325,"place","sc:aurora_glass",16,"Place 16 Aurora Glass.","Machines"],[329,"have","sc:gilded_circuit",1,"Craft Gilded Circuits.","Machines"],[330,"place","sc:gilded_circuit",4,"Place 4 Gilded Circuits.","Machines"],[331,"place","sc:gilded_circuit",16,"Place 16 Gilded Circuits.","Machines"],[296,"have","sc:signal_pylon",1,"Craft Signal Pylons.","Machines"],[297,"place","sc:signal_pylon",4,"Place 4 Signal Pylons.","Machines"],[298,"place","sc:signal_pylon",16,"Place 16 Signal Pylons.","Machines"],[287,"have","sc:relay_coil",1,"Craft Relay Coils.","Machines"],[288,"place","sc:relay_coil",4,"Place 4 Relay Coils.","Machines"],[289,"place","sc:relay_coil",16,"Place 16 Relay Coils.","Machines"],[290,"have","sc:capacitor_bank",1,"Craft Capacitor Banks.","Machines"],[291,"place","sc:capacitor_bank",4,"Place 4 Capacitor Banks.","Machines"],[292,"place","sc:capacitor_bank",16,"Place 16 Capacitor Banks.","Machines"],[302,"have","sc:star_tile",1,"Craft Star Tiles.","Machines"],[303,"place","sc:star_tile",4,"Place 4 Star Tiles.","Machines"],[304,"place","sc:star_tile",16,"Place 16 Star Tiles.","Machines"],[305,"have","sc:ion_vent",1,"Craft Ion Vents.","Machines"],[306,"place","sc:ion_vent",4,"Place 4 Ion Vents.","Machines"],[307,"place","sc:ion_vent",16,"Place 16 Ion Vents.","Machines"],[308,"have","sc:phase_pane_block",1,"Craft Phase Pane Blocks.","Machines"],[309,"place","sc:phase_pane_block",4,"Place 4 Phase Pane Blocks.","Machines"],[310,"place","sc:phase_pane_block",16,"Place 16 Phase Pane Blocks.","Machines"],[311,"have","sc:memory_lattice",1,"Craft Memory Lattice.","Machines"],[312,"place","sc:memory_lattice",4,"Place 4 Memory Lattice.","Machines"],[313,"place","sc:memory_lattice",16,"Place 16 Memory Lattice.","Machines"],[314,"have","sc:gravity_plate",1,"Craft Gravity Plates.","Machines"],[315,"place","sc:gravity_plate",4,"Place 4 Gravity Plates.","Machines"],[316,"place","sc:gravity_plate",16,"Place 16 Gravity Plates.","Machines"],[317,"have","sc:echo_stone",1,"Craft Echo Stone.","Machines"],[318,"place","sc:echo_stone",4,"Place 4 Echo Stone.","Machines"],[319,"place","sc:echo_stone",16,"Place 16 Echo Stone.","Machines"],[320,"have","sc:pulse_brick",1,"Craft Pulse Bricks.","Machines"],[321,"place","sc:pulse_brick",4,"Place 4 Pulse Bricks.","Machines"],[322,"place","sc:pulse_brick",16,"Place 16 Pulse Bricks.","Machines"],[338,"have","sc:comet_crate",1,"Craft Comet Crates.","Machines"],[339,"place","sc:comet_crate",4,"Place 4 Comet Crates.","Machines"],[340,"place","sc:comet_crate",16,"Place 16 Comet Crates.","Machines"],[341,"have","sc:filament_mesh",1,"Craft Filament Mesh.","Machines"],[342,"place","sc:filament_mesh",4,"Place 4 Filament Mesh.","Machines"],[343,"place","sc:filament_mesh",16,"Place 16 Filament Mesh.","Machines"],[344,"have","sc:ward_stone",1,"Craft Ward Stone.","Machines"],[345,"place","sc:ward_stone",4,"Place 4 Ward Stone.","Machines"],[346,"place","sc:ward_stone",16,"Place 16 Ward Stone.","Machines"],[293,"have","sc:rune_altar",1,"Craft Rune Altars.","Machines"],[294,"place","sc:rune_altar",4,"Place 4 Rune Altars.","Machines"],[295,"place","sc:rune_altar",16,"Place 16 Rune Altars.","Machines"],[332,"have","sc:null_lamp",1,"Craft Null Lamps.","Machines"],[333,"place","sc:null_lamp",4,"Place 4 Null Lamps.","Machines"],[334,"place","sc:null_lamp",16,"Place 16 Null Lamps.","Machines"],[347,"have","sc:repair_gel",1,"Craft Repair Gel.","Devices"],[348,"have","sc:aether_apple",1,"Craft an Aether Apple.","Devices"],[375,"eat","sc:aether_apple",1,"Eat an Aether Apple.","Devices"],[376,"eat","sc:aether_apple",5,"Eat 5 Aether Apples.","Devices"],[349,"have","sc:arc_wand",1,"Craft an Arc Wand.","Devices"],[377,"wand","sc:arc_wand",1,"Land 1 Arc Wand hits.","Devices"],[378,"wand","sc:arc_wand",5,"Land 5 Arc Wand hits.","Devices"],[379,"wand","sc:arc_wand",15,"Land 15 Arc Wand hits.","Devices"],[380,"wand","sc:arc_wand",40,"Land 40 Arc Wand hits.","Devices"],[350,"have","sc:frost_wand",1,"Craft a Frost Wand.","Devices"],[381,"wand","sc:frost_wand",1,"Land 1 Frost Wand hits.","Devices"],[382,"wand","sc:frost_wand",5,"Land 5 Frost Wand hits.","Devices"],[383,"wand","sc:frost_wand",15,"Land 15 Frost Wand hits.","Devices"],[384,"wand","sc:frost_wand",40,"Land 40 Frost Wand hits.","Devices"],[351,"have","sc:solar_wand",1,"Craft a Solar Wand.","Devices"],[385,"wand","sc:solar_wand",1,"Land 1 Solar Wand hits.","Devices"],[386,"wand","sc:solar_wand",5,"Land 5 Solar Wand hits.","Devices"],[387,"wand","sc:solar_wand",15,"Land 15 Solar Wand hits.","Devices"],[388,"wand","sc:solar_wand",40,"Land 40 Solar Wand hits.","Devices"],[352,"have","sc:grave_wand",1,"Craft a Grave Wand.","Devices"],[389,"wand","sc:grave_wand",1,"Land 1 Grave Wand hits.","Devices"],[390,"wand","sc:grave_wand",5,"Land 5 Grave Wand hits.","Devices"],[391,"wand","sc:grave_wand",15,"Land 15 Grave Wand hits.","Devices"],[392,"wand","sc:grave_wand",40,"Land 40 Grave Wand hits.","Devices"],[353,"have","sc:hover_boots",1,"Craft Hover Boots.","Devices"],[354,"have","sc:phase_sword",1,"Craft a Phase Sword.","Devices"],[355,"have","sc:phase_pickaxe",1,"Craft a Phase Pickaxe.","Devices"],[356,"have","sc:quest_codex",1,"Craft a Stellar Codex.","Devices"],[357,"have","sc:node_key",1,"Craft a Node Key.","Devices"],[358,"have","sc:pulse_charm",1,"Craft a Pulse Charm.","Devices"],[359,"have","sc:ward_charm",1,"Craft a Ward Charm.","Devices"],[360,"have","sc:haste_charm",1,"Craft a Haste Charm.","Devices"],[361,"have","sc:glow_charm",1,"Craft a Glow Charm.","Devices"],[362,"have","sc:leap_charm",1,"Craft a Leap Charm.","Devices"],[363,"have","sc:feast_charm",1,"Craft a Feast Charm.","Devices"],[364,"have","sc:charged_cell",1,"Craft a Charged Cell.","Devices"],[365,"have","sc:ion_battery",1,"Craft an Ion Battery.","Devices"],[367,"have","sc:star_thread",1,"Craft Star Thread.","Devices"],[366,"have","sc:silk_spool",1,"Craft a Silk Spool.","Devices"],[368,"have","sc:comet_chip",1,"Craft a Comet Chip.","Devices"],[369,"have","sc:rune_ink",1,"Craft Rune Ink.","Devices"],[372,"have","sc:echo_bell",1,"Craft an Echo Bell.","Devices"],[370,"have","sc:orbit_map",1,"Craft an Orbit Map.","Devices"],[371,"have","sc:beacon_seed",1,"Craft a Beacon Seed.","Devices"],[374,"have","sc:broken_relay",1,"Craft a Broken Relay.","Devices"],[373,"have","sc:null_flask",1,"Craft a Null Flask.","Devices"],[396,"have","sc:dust_core",1,"Forge the Dust Core.","Stellar Finale"],[397,"have","sc:shard_core",1,"Forge the Shard Core.","Stellar Finale"],[398,"have","sc:lumen_core",1,"Forge the Lumen Core.","Stellar Finale"],[399,"have","sc:circuit_core",1,"Forge the Circuit Core.","Stellar Finale"],[400,"have","sc:prism_core",1,"Forge the Prism Core.","Stellar Finale"],[401,"have","sc:orbit_core",1,"Forge the Orbit Core.","Stellar Finale"],[402,"have","sc:titan_core",1,"Forge the Titan Core.","Stellar Finale"],[403,"have","sc:relic_core",1,"Prepare the Relic Core.","Stellar Finale"],[404,"have","sc:stellar_forge",1,"Craft the Stellar Forge.","Stellar Finale"],[405,"have","sc:stellar_core",1,"Create the Stellar Core at the Stellar Forge.","Stellar Finale"],[406,"have","minecraft:oak_log",8,"Collect or craft 8 oak log.","Survival"],[407,"have","minecraft:oak_planks",32,"Collect or craft 32 oak planks.","Survival"],[408,"have","minecraft:stick",16,"Collect or craft 16 stick.","Survival"],[409,"have","minecraft:crafting_table",1,"Collect or craft 1 crafting table.","Survival"],[410,"have","minecraft:wooden_pickaxe",1,"Collect or craft 1 wooden pickaxe.","Survival"],[411,"have","minecraft:cobblestone",16,"Collect or craft 16 cobblestone.","Survival"],[412,"have","minecraft:furnace",1,"Collect or craft 1 furnace.","Survival"],[413,"have","minecraft:stone_pickaxe",1,"Collect or craft 1 stone pickaxe.","Survival"],[414,"have","minecraft:coal",8,"Collect or craft 8 coal.","Survival"],[415,"have","minecraft:torch",16,"Collect or craft 16 torch.","Survival"],[416,"have","minecraft:raw_copper",16,"Collect or craft 16 raw copper.","Survival"],[417,"have","minecraft:copper_ingot",16,"Collect or craft 16 copper ingot.","Survival"],[418,"have","minecraft:raw_iron",8,"Collect or craft 8 raw iron.","Survival"],[419,"have","minecraft:iron_ingot",8,"Collect or craft 8 iron ingot.","Survival"],[420,"have","minecraft:iron_pickaxe",1,"Collect or craft 1 iron pickaxe.","Survival"],[421,"have","minecraft:iron_sword",1,"Collect or craft 1 iron sword.","Survival"],[422,"have","minecraft:shield",1,"Collect or craft 1 shield.","Survival"],[423,"have","minecraft:raw_gold",8,"Collect or craft 8 raw gold.","Survival"],[424,"have","minecraft:gold_ingot",8,"Collect or craft 8 gold ingot.","Survival"],[425,"have","minecraft:redstone",16,"Collect or craft 16 redstone.","Survival"],[426,"have","minecraft:lapis_lazuli",8,"Collect or craft 8 lapis lazuli.","Survival"],[427,"have","minecraft:diamond",3,"Collect or craft 3 diamond.","Survival"],[428,"have","minecraft:diamond_pickaxe",1,"Collect or craft 1 diamond pickaxe.","Survival"],[429,"have","minecraft:obsidian",10,"Collect or craft 10 obsidian.","Survival"],[430,"have","minecraft:flint_and_steel",1,"Collect or craft 1 flint and steel.","Survival"],[431,"have","minecraft:blaze_rod",4,"Collect or craft 4 blaze rod.","Survival"],[432,"have","minecraft:quartz",16,"Collect or craft 16 quartz.","Survival"],[433,"have","minecraft:ancient_debris",1,"Collect or craft 1 ancient debris.","Survival"],[434,"have","minecraft:netherite_ingot",1,"Collect or craft 1 netherite ingot.","Survival"] ,[435,"have","sc:beacon_seed",1,"Prepare a Beacon Seed for the Astral Gateway.","Astral Gateway"],[436,"have","sc:charged_cell",4,"Prepare 4 Charged Cells to power the gateway.","Astral Gateway"],[437,"have","sc:broken_relay",1,"Recover a Broken Relay for the gateway control circuit.","Astral Gateway"],[438,"have","sc:orbit_map",1,"Prepare an Orbit Map before opening the route.","Astral Gateway"],[439,"have","sc:rune_altar",1,"Build a Rune Altar for advanced rune work.","Runic Forging"],[440,"have","sc:rune_ink",4,"Prepare 4 Rune Ink for the forging process.","Runic Forging"],[441,"have","sc:rune_forging_template",1,"Forge your first Rune Forging Template.","Runic Forging"],[442,"have","sc:ward_charm",1,"Prepare a Ward Charm as your first rune-compatible focus.","Runic Forging"],[443,"have","sc:relic_low",4,"Recover 4 weathered relics from surface ruin exploration.","Ruin Challenges"],[444,"have","sc:relic_mid",2,"Recover 2 ancient relics from deeper ruin expeditions.","Ruin Challenges"],[445,"have","sc:relic_high",1,"Recover a stellar relic from a dangerous ruin site.","Ruin Challenges"],[446,"have","sc:relic_core",1,"Recover a Relic Core from a major ruin expedition.","Ruin Challenges"],[447,"kill","sc:void_moth",3,"Defeat 3 Void Moths in the Astral Realm.","Astral Gateway"],[448,"have","sc:orbit_grit",8,"Recover 8 Orbit Grit from the Astral Realm.","Astral Gateway"],[449,"have","sc:rune_stellar",1,"Forge a Stellar Rune at the Rune Altar.","Runic Forging"],[450,"have","sc:rune_ward",1,"Forge a Ward Rune at the Rune Altar.","Runic Forging"],[451,"have","sc:rune_swift",1,"Forge a Swift Rune at the Rune Altar.","Runic Forging"],[452,"have","sc:rune_insight",1,"Forge an Insight Rune at the Rune Altar.","Runic Forging"],[453,"have","sc:rune_void",1,"Forge a Void Rune at the Rune Altar.","Runic Forging"],[454,"kill","sc:node_guardian",1,"Defeat the guardian in the Astral Ruin combat chamber.","Ruin Challenges"],[455,"have","sc:relic_core",2,"Claim 2 Relic Cores from the final ruin treasure chamber.","Ruin Challenges"],[456,"gateway","astral",1,"Activate the Astral Gateway and open the path to the Astral Realm.","Astral Gateway"],[457,"visit","astral",1,"Enter the Astral Realm for the first time.","Astral Gateway"],[458,"region","dust",1,"Explore the Dust floating island in the Astral Realm.","Astral Gateway"],[459,"region","prism",1,"Explore the Prism floating island in the Astral Realm.","Astral Gateway"],[460,"region","orbit",1,"Explore the Orbit floating island in the Astral Realm.","Astral Gateway"],[461,"rune_apply","any",1,"Apply a rune to an equipped item with the Rune Forging Template.","Runic Forging"],[462,"rune_kill","any",3,"Defeat 3 Stellar Circuit creatures while wielding a rune-enhanced weapon.","Runic Forging"],[463,"ruin_find","grand",1,"Discover a Grand Ruin generated in the Overworld.","Ruin Challenges"],[464,"rune_upgrade","any",5,"Upgrade runes five times across your equipped gear.","Runic Forging"],[465,"rune_upgrade","any",15,"Reach fifteen rune upgrades across your equipped gear.","Runic Forging"],[466,"region","archive",1,"Explore the three-floor Astral Archive in the Astral Realm.","Ruin Challenges"],[467,"core_forge","stellar",1,"Forge the Stellar Core at the Stellar Forge.","Stellar Finale"],[468,"archaeology_ruin","any",1,"Discover an Archaeological Ruin in the Overworld.","Archaeology"],[469,"archaeology_ruin","any",3,"Discover three Archaeological Ruins.","Archaeology"],[470,"archaeology_dig","any",6,"Excavate six archaeological dig sites.","Archaeology"],[471,"artifact","sc:artifact_sun_disc",1,"Discover and register the Sun Disc.","Archaeology"],[472,"artifact","sc:artifact_orbit_chart",1,"Discover and register the Orbit Chart.","Archaeology"],[473,"artifact","sc:artifact_memory_shard",1,"Discover and register the Memory Shard.","Archaeology"],[474,"artifact","sc:artifact_prism_seal",1,"Discover and register the Prism Seal.","Archaeology"],[475,"artifact","sc:artifact_void_crown",1,"Discover and register the Void Crown.","Archaeology"],[476,"artifact","sc:artifact_stellar_compass",1,"Discover and register the Stellar Compass.","Archaeology"],[477,"artifact_all","all",6,"Complete the six-piece Artifact Catalog.","Archaeology"],[478,"archaeologist_trade","any",1,"Complete a trade with a travelling archaeologist.","Archaeology"],[479,"archaeologist_trade","any",5,"Complete five archaeologist trades.","Archaeology"],[480,"kill","sc:node_guardian",3,"Defeat three guardians protecting ancient sites.","Archaeology"],[481,"archaeologist_trade","any",10,"Complete ten archaeologist trades to prove your mastery of ancient exchange.","Archaeology"]];
QUESTS.push(...ARCANE_QUESTS);
QUESTS.sort((a, b) => a[0] - b[0]); // Keep persistent progress indexes stable; presentation order is handled separately.
const TOTAL = QUESTS.length;
const MASK = "sc:mask";

function maskOf(p) {
  let s = p.getDynamicProperty(MASK);
  if (typeof s !== "string") s = "0".repeat(TOTAL);
  else if (s.length < TOTAL) s = s + "0".repeat(TOTAL - s.length);
  else if (s.length > TOTAL) s = s.slice(0, TOTAL);
  return s;
}
function saveMask(p, s) { p.setDynamicProperty(MASK, s); }
function num(p, key) {
  const v = p.getDynamicProperty(key);
  return typeof v === "number" ? v : 0;
}
function addNum(p, key, n) {
  const next = num(p, key) + n;
  p.setDynamicProperty(key, next);
  return next;
}
function playerInventoryContainer(p) {
  let inventory;
  try { inventory = p.getComponent(EntityComponentTypes.Inventory); } catch (e) {}
  if (!inventory) {
    try { inventory = p.getComponent("minecraft:inventory"); } catch (e) {}
  }
  const container = inventory && inventory.container;
  if (!container) return undefined;
  try { if (container.isValid === false) return undefined; } catch (e) { return undefined; }
  return container;
}

function ensureQuestBook(player) {
  const container = playerInventoryContainer(player);
  if (!container) return false;
  try {
    for (let slot = 0; slot < container.size; slot++) {
      const stack = container.getItem(slot);
      if (stack && stack.typeId === "sc:quest_codex") return true;
    }
    const leftover = container.addItem(new ItemStack("sc:quest_codex", 1));
    if (leftover) player.dimension.spawnItem(leftover, player.location);
    return true;
  } catch (error) { return false; }
}

function ensureQuestBookWithRetry(player, attempts = 0) {
  if (ensureQuestBook(player)) return;
  if (attempts < 10) system.runTimeout(() => ensureQuestBookWithRetry(player, attempts + 1), 20);
  else { try { player.sendMessage("§cStellar Circuit could not deliver your Quest Book. Use /give @s sc:quest_codex."); } catch (e) {} }
}
function inventorySnapshot(p) {
  const counts = Object.create(null);
  const container = playerInventoryContainer(p);
  const slots = [];
  if (!container) return { container: undefined, counts, slots };
  try {
    for (let slot = 0; slot < container.size; slot++) {
      const stack = container.getItem(slot);
      if (!stack || stack.amount <= 0) continue;
      slots.push({ slot, typeId: stack.typeId, amount: stack.amount });
      counts[stack.typeId] = (counts[stack.typeId] || 0) + stack.amount;
    }
  } catch (e) {
    return { container: undefined, counts: Object.create(null), slots: [] };
  }
  return { container, counts, slots };
}
function inventoryCounts(p) {
  return inventorySnapshot(p).counts;
}
function takeFromInventorySnapshot(snapshot, typeId, amount) {
  if (!snapshot || !snapshot.container || amount <= 0 || (snapshot.counts[typeId] || 0) < amount) return 0;
  let remaining = amount;
  for (const entry of snapshot.slots) {
    if (entry.typeId !== typeId || remaining <= 0) continue;
    const stack = snapshot.container.getItem(entry.slot);
    if (!stack || stack.typeId !== typeId) continue;
    const removed = Math.min(stack.amount, remaining);
    const nextAmount = stack.amount - removed;
    stack.amount = nextAmount;
    snapshot.container.setItem(entry.slot, nextAmount > 0 ? stack : undefined);
    remaining -= removed;
    entry.amount -= removed;
  }
  const removed = amount - remaining;
  if (removed > 0) snapshot.counts[typeId] = Math.max(0, (snapshot.counts[typeId] || 0) - removed);
  return removed;
}
function progressValue(p, counts, type, target) {
  if (type === "kill") return num(p, "sc:k:" + target);
  if (type === "killany") return num(p, "sc:k:any");
  if (type === "place") return num(p, "sc:p:" + target);
  if (type === "eat") return num(p, "sc:e:" + target);
  if (type === "wand") return num(p, "sc:w:" + target);
  if (type === "gateway") return num(p, "sc:astral_gateway_activated");
  if (type === "visit") return num(p, "sc:astral_visits");
  if (type === "region") return num(p, "sc:astral_region:" + target);
  if (type === "rune_apply") return num(p, "sc:runes_applied");
  if (type === "rune_kill") return num(p, "sc:rune_kills");
  if (type === "rune_upgrade") return num(p, "sc:rune_upgrades");
  if (type === "ruin_find") return num(p, "sc:grand_ruins_found");
  if (type === "core_forge") return num(p, "sc:stellar_core_created");
  if (type === "archaeology_ruin") return num(p, "sc:archaeology_ruins_found");
  if (type === "archaeology_dig") return num(p, "sc:archaeology_excavated");
  if (type === "archaeologist_trade") return num(p, "sc:archaeologist_trades");
  if (type === "artifact") return num(p, "sc:artifact_found:" + target);
  if (type === "artifact_all") return ARTIFACTS.filter((a) => num(p, "sc:artifact_found:" + a.id) > 0).length;
  if (type === "arcane_learn") return num(p, "sc:arcane_learn:" + target);
  if (type === "arcane_cast") return num(p, target === "any" ? "sc:arcane_cast:any" : "sc:arcane_cast:" + target);
  if (type === "arcane_synergy") return num(p, "sc:arcane_synergy");
  return 0;
}
function submittedQuestProgress(p, q) {
  if (q[1] === "have") return num(p, "sc:sub:" + q[0]);
  if (q[1] === "have_all") {
    return q[2].split(",").every((id) => num(p, "sc:sub:" + q[0] + ":" + id) > 0) ? 1 : 0;
  }
  return progressValue(p, inventoryCounts(p), q[1], q[2]);
}
function questProgressValue(p, counts, q) {
  if (q[1] === "have" || q[1] === "have_all") return submittedQuestProgress(p, q);
  return progressValue(p, counts, q[1], q[2]);
}
function claimedMaskOf(p) {
  let mask = p.getDynamicProperty("sc:claimed");
  if (typeof mask !== "string") {
    // Existing 0.6.0 completions already paid their rewards; do not pay them twice.
    mask = maskOf(p);
    p.setDynamicProperty("sc:claimed", mask);
  } else if (mask.length < TOTAL) { mask += "0".repeat(TOTAL-mask.length); p.setDynamicProperty("sc:claimed",mask);
  } else if (mask.length > TOTAL) { mask = mask.slice(0,TOTAL); p.setDynamicProperty("sc:claimed",mask);
  }
  return mask;
}
function saveClaimedMask(p, mask) { p.setDynamicProperty("sc:claimed", mask); }
function completeQuest(p, q) {
  const chars = maskOf(p).split("");
  if (chars[q[0]] === "1") return false;
  chars[q[0]] = "1";
  saveMask(p, chars.join(""));
  return true;
}
function submitQuestItems(p, q) {
  if (q[1] !== "have" && q[1] !== "have_all") return { changed: 0, complete: false };
  const snapshot = inventorySnapshot(p);
  let changed = 0;
  if (q[1] === "have") {
    const current = num(p, "sc:sub:" + q[0]);
    const remaining = Math.max(0, q[3] - current);
    const offered = Math.min(remaining, snapshot.counts[q[2]] || 0);
    if (offered > 0) {
      changed = takeFromInventorySnapshot(snapshot, q[2], offered);
      if (changed > 0) p.setDynamicProperty("sc:sub:" + q[0], current + changed);
    }
  } else {
    for (const id of q[2].split(",")) {
      if (num(p, "sc:sub:" + q[0] + ":" + id) > 0) continue;
      if ((snapshot.counts[id] || 0) > 0 && takeFromInventorySnapshot(snapshot, id, 1) === 1) {
        p.setDynamicProperty("sc:sub:" + q[0] + ":" + id, 1);
        changed++;
      }
    }
  }
  const complete = submittedQuestProgress(p, q) >= q[3];
  if (complete) completeQuest(p, q);
  return { changed, complete };
}
function claimQuestReward(p, q) {
  const mask = maskOf(p);
  if (mask[q[0]] !== "1") return false;
  const claimed = claimedMaskOf(p).split("");
  if (claimed[q[0]] === "1") return false;
  grantQuestReward(p, q);
  claimed[q[0]] = "1";
  saveClaimedMask(p, claimed.join(""));
  return true;
}
function completedCount(mask) {
  let n = 0;
  for (let i = 0; i < mask.length; i++) if (mask[i] === "1") n++;
  return n;
}
function chapterLeft(mask) {
  const left = Object.create(null);
  for (let i = 0; i < QUESTS.length; i++) {
    if (mask[i] === "1") continue;
    const ch = QUESTS[i][5];
    left[ch] = (left[ch] || 0) + 1;
  }
  return left;
}

function scan(p, announce) {
  claimedMaskOf(p);
  const counts = inventoryCounts(p);
  let mask = maskOf(p);
  const done = [];
  const chars = mask.split("");
  for (let i = 0; i < QUESTS.length; i++) {
    if (chars[i] === "1") continue;
    const q = QUESTS[i];
    if (q[1] === "have" || q[1] === "have_all") continue;
    if (questProgressValue(p, counts, q) >= q[3]) {
      chars[i] = "1";
      done.push(q);
    }
  }
  if (!done.length) return completedCount(mask);
  mask = chars.join("");
  saveMask(p, mask);
  const totalDone = completedCount(mask);
  if (announce) {
    const latest = done[done.length - 1];
    p.onScreenDisplay.setActionBar("§a✦ Quest complete §r" + latest[4] + " §7(" + totalDone + "/" + TOTAL + ")");
    try { p.playSound("random.orb"); } catch (e) {}
  }
  return totalDone;
}

const CHAPTER_LABELS = {
  "Dust tier": "Ⅰ · Dust — 尘埃符文",
  "Shard tier": "Ⅱ · Shard — 碎晶符文",
  "Lumen tier": "Ⅲ · Lumen — 辉光符文",
  "Circuit tier": "Ⅳ · Circuit — 星辉回路",
  "Prism tier": "Ⅴ · Prism — 棱镜节点",
  "Orbit tier": "Ⅵ · Orbit — 轨道阶段",
  "Titan tier": "Ⅶ · Titan — 泰坦核心",
  "Hunting": "生物图鉴 · Hunting",
  "Machines": "机械档案 · Machines",
  "Devices": "符文装置 · Devices",
  "Astral Gateway": "星辉异界 · Astral Gateway",
  "Runic Forging": "符文锻造 · Runic Forging",
  "Ruin Challenges": "遗迹挑战 · Ruin Challenges",
  "Archaeology": "考古图鉴 · Archaeology",
  "Arcane Awakening": "奥术觉醒 · Arcane Awakening",
};
const CHAPTER_REWARDS = {
  "Survival": ["minecraft:bread", 1, 2],
  "Dust tier": ["sc:dust_grit", 1, 1],
  "Shard tier": ["sc:shard_grit", 1, 2],
  "Lumen tier": ["sc:lumen_grit", 1, 2],
  "Circuit tier": ["sc:circuit_grit", 1, 3],
  "Prism tier": ["sc:prism_grit", 1, 3],
  "Orbit tier": ["sc:orbit_grit", 1, 4],
  "Titan tier": ["sc:titan_grit", 1, 5],
  "Hunting": ["sc:shard_grit", 1, 2],
  "Machines": ["sc:charged_cell", 1, 4],
  "Devices": ["sc:rune_ink", 1, 4],
  "Astral Gateway": ["sc:charged_cell", 1, 4],
  "Runic Forging": ["sc:rune_ink", 2, 4],
  "Ruin Challenges": ["sc:relic_low", 1, 3],
  "Archaeology": ["sc:relic_mid", 1, 5],
  "Stellar Finale": ["sc:star_thread", 2, 10],
  "Arcane Awakening": ["sc:arcane_essence", 2, 6],
};
function grantQuestReward(p, q) {
  const reward = CHAPTER_REWARDS[q[5]] || ["sc:dust_grit", 1, 1];
  try {
    const inv = p.getComponent("minecraft:inventory");
    const container = inv && inv.container;
    const stack = new ItemStack(reward[0], reward[1]);
    const leftover = container ? container.addItem(stack) : stack;
    if (leftover) p.dimension.spawnItem(leftover, p.location);
  } catch (e) {}
  try { p.addExperience(reward[2]); } catch (e) {}
}
function showCodexForm(p, form, handler) {
  form.show(p).then((response) => {
    if (!response || response.canceled || response.selection === undefined) return;
    handler(response.selection);
  }).catch(() => {
    try { p.onScreenDisplay.setActionBar("§cCodex unavailable. Close other forms and try again."); } catch (e) {}
  });
}

function itemName(id) {
  return String(id || "").replace(/^(sc|minecraft):/, "").split("_").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}
const BLOCK_TEXTURE_ITEMS = new Set([
  "aurora_glass", "capacitor_bank", "circuit_block", "circuit_bricks", "circuit_glass", "circuit_lamp",
  "arcane_altar", "comet_crate", "dust_block", "dust_bricks", "dust_glass", "dust_lamp", "echo_stone", "filament_mesh",
  "gilded_circuit", "gravity_plate", "helix_pillar", "ion_vent", "lumen_block", "lumen_bricks",
  "lumen_glass", "lumen_lamp", "memory_lattice", "null_lamp", "orbit_block", "orbit_bricks",
  "orbit_glass", "orbit_lamp", "phase_pane_block", "prism_block", "prism_bricks", "prism_glass",
  "prism_lamp", "pulse_brick", "relay_coil", "rune_altar", "scrap_plating", "shard_block",
  "shard_bricks", "shard_glass", "shard_lamp", "signal_pylon", "star_tile", "titan_block",
  "titan_bricks", "titan_glass", "titan_lamp", "void_grate", "ward_stone", "dust_workbench"
]);
const MOB_IDS = new Set([
  "circuit_wisp", "forge_sentinel", "lumen_moth", "shard_crawler", "rune_stalker", "plasma_bat",
  "node_guardian", "dust_wraith", "coil_serpent", "prism_beetle", "orbit_drone", "core_titan",
  "comet_hound", "filament_leech", "helix_sentry", "scrap_golem", "void_moth", "aurora_sprite"
]);
const VANILLA_ITEM_ICONS = {
  "minecraft:redstone": "textures/items/redstone_dust",
  "minecraft:torch": "textures/blocks/torch_on",
  "minecraft:brewing_stand": "textures/items/brewing_stand",
  "minecraft:ink_sac": "textures/items/ink_sac",
  "minecraft:glass_bottle": "textures/items/potion_bottle_empty",
  "minecraft:map": "textures/items/map_filled",
  "minecraft:beacon": "textures/blocks/beacon",
  "minecraft:apple": "textures/items/apple",
  "minecraft:bread": "textures/items/bread",
  "minecraft:stick": "textures/items/stick",
  "minecraft:book": "textures/items/book_normal",
  "minecraft:gold_ingot": "textures/items/gold_ingot",
  "minecraft:iron_ingot": "textures/items/iron_ingot",
  "minecraft:iron_nugget": "textures/items/iron_nugget",
  "minecraft:slime_ball": "textures/items/slimeball",
  "minecraft:ice": "textures/blocks/ice",
  "minecraft:blaze_powder": "textures/items/blaze_powder",
  "minecraft:bone": "textures/items/bone",
  "minecraft:quartz": "textures/items/quartz",
  "sc:arcane_tome": "textures/items/quest_codex",
  "sc:arcane_essence": "textures/items/prism_gem",
  "sc:arcane_focus_flame": "textures/items/solar_wand",
  "sc:arcane_focus_frost": "textures/items/frost_wand",
  "sc:arcane_focus_gale": "textures/items/hover_boots",
  "sc:arcane_focus_life": "textures/items/aether_apple",
  "sc:arcane_focus_void": "textures/items/grave_wand",
  "sc:arcane_altar": "textures/blocks/rune_altar",
  "minecraft:string": "textures/items/string",
  "sc:relic_low": "textures/items/dust_gem",
  "sc:relic_mid": "textures/items/prism_gem",
  "sc:relic_high": "textures/items/titan_gem",
  "sc:relic_core": "textures/items/titan_gem",
  "sc:artifact_sun_disc": "textures/items/dust_gem",
  "sc:artifact_orbit_chart": "textures/items/orbit_map",
  "sc:artifact_memory_shard": "textures/items/echo_bell",
  "sc:artifact_prism_seal": "textures/items/prism_gem",
  "sc:artifact_void_crown": "textures/items/titan_gem",
  "sc:artifact_stellar_compass": "textures/items/comet_chip",
  "sc:archaeology_site": "textures/blocks/echo_stone"
};
function itemIcon(id) {
  if (!id) return undefined;
  if (VANILLA_ITEM_ICONS[id]) return VANILLA_ITEM_ICONS[id];
  if (id.startsWith("sc:")) {
    const name = id.slice(3);
    if (MOB_IDS.has(name)) return undefined;
    return BLOCK_TEXTURE_ITEMS.has(name) ? "textures/blocks/" + name + ".png" : "textures/items/" + name + ".png";
  }
  return undefined;
}
function addItemButton(form, label, id) {
  const icon = itemIcon(id);
  if (icon) form.button(label, icon);
  else form.button(label);
}
function progressBar(value, max, width) {
  const filled = max > 0 ? Math.max(0, Math.min(width, Math.round(value / max * width))) : 0;
  return "§b" + "■".repeat(filled) + "§8" + "□".repeat(width - filled) + "§r";
}
function questTargetIds(q) {
  return q[2] ? q[2].split(",") : [];
}
const QUEST_DISPLAY_PRIORITY = {
  "Dust tier": ["dust_grit", "dust_fragment", "dust_workbench", "dust_gem", "dust_block", "dust_bricks", "dust_lamp", "dust_glass", "dust_ration", "dust_sword", "dust_pickaxe", "dust_axe", "dust_shovel", "dust_hoe", "dust_helmet", "dust_chestplate", "dust_leggings", "dust_boots"],
  "Devices": ["repair_gel", "aether_apple", "arc_wand", "frost_wand", "solar_wand", "grave_wand", "hover_boots", "phase_sword", "phase_pickaxe", "quest_codex", "node_key", "pulse_charm", "ward_charm", "haste_charm", "glow_charm", "leap_charm", "feast_charm", "charged_cell", "ion_battery", "star_thread", "silk_spool", "comet_chip", "rune_ink", "echo_bell", "orbit_map", "beacon_seed", "broken_relay", "null_flask"],
  "Machines": ["void_grate", "scrap_plating", "helix_pillar", "aurora_glass", "gilded_circuit", "signal_pylon", "relay_coil", "capacitor_bank", "star_tile", "ion_vent", "phase_pane_block", "memory_lattice", "gravity_plate", "echo_stone", "pulse_brick", "comet_crate", "filament_mesh", "ward_stone", "rune_altar", "null_lamp"]
};
function chapterQuestList(chapter) {
  const list = QUESTS.filter((q) => q[5] === chapter);
  const order = QUEST_DISPLAY_PRIORITY[chapter];
  if (!order) return list;
  const rank = Object.create(null);
  for (let i = 0; i < order.length; i++) rank["sc:" + order[i]] = i;
  return list.sort((a, b) => (rank[a[2]] === undefined ? 999 : rank[a[2]]) -
    (rank[b[2]] === undefined ? 999 : rank[b[2]]) || a[0] - b[0]);
}
function questItemIcon(q) {
  const ids = questTargetIds(q);
  return ids.length === 1 ? ids[0] : undefined;
}

// HUD visibility follows the same progression gates as the Quest Book:
// Survival is sequential; Dust opens after Survival, while the other
// chapter branches remain browseable just as they are in the Codex map.
function unlockedQuestList(p, mask) {
  const survival = chapterQuestList("Survival");
  const survivalDone = survival.every((q) => mask[q[0]] === "1");
  const legacyDustProgress = chapterQuestList("Dust tier").some((q) => mask[q[0]] === "1");
  const result = [];
  for (const chapter of CODEX_CHAPTER_ORDER) {
    const list = chapterQuestList(chapter);
    if (!list.length) continue;
    if (chapter === "Dust tier" && !legacyDustProgress && !survivalDone) continue;
    if (chapter === "Survival") {
      for (let i = 0; i < list.length; i++) {
        if (i > 0 && mask[list[i - 1][0]] !== "1") break;
        result.push(list[i]);
      }
      continue;
    }
    result.push(...list);
  }
  return result;
}
function questHudText(p) {
  const mask = maskOf(p);
  const unlocked = unlockedQuestList(p, mask);
  const expanded = p.getDynamicProperty("sc:hud_expanded") === true;
  const limit = expanded ? 10 : 5;
  const counts = inventoryCounts(p);
  const locale = playerLocale(p);
  const zh = locale.startsWith("zh");
  const ja = locale.startsWith("ja");
  const title = zh ? "§b✦ 星辉回路任务" : ja ? "§b✦ ステラ回路クエスト" : "§b✦ STELLAR CIRCUIT QUESTS";
  const doneLabel = zh ? "已完成" : ja ? "完了" : "DONE";
  const hint = zh ? "双击潜行键：展开/收起" : ja ? "スニークを2回タップ：展開/折りたたみ" : "Double-tap Sneak: expand/collapse";
  const lines = [title + " §8· §f" + unlocked.length + (zh ? " 项已解锁" : ja ? " 件解放済み" : " unlocked")];
  for (const q of unlocked.slice(0, limit)) {
    const complete = mask[q[0]] === "1";
    const value = Math.min(questProgressValue(p, counts, q), q[3]);
    const description = Array.from(questDescription(p, q)).slice(0, 30).join("");
    lines.push((complete ? "§a✓ " : "§b◆ ") + "§f" + description +
      " §7" + (complete ? doneLabel : value + "/" + q[3]));
  }
  const remaining = unlocked.length - Math.min(unlocked.length, limit);
  if (remaining > 0) lines.push("§8+" + remaining + (zh ? " 项已解锁（任务书查看）" : ja ? " 件はタスクブックで表示" : " more — see Quest Book"));
  lines.push("§8" + hint);
  return lines.join("\n");
}


/* Recipe data mirrors the add-on's BP/recipes files. Each ingredient button is
   clickable and opens that ingredient's own recipe when one is available. */
const RECIPE_BOOK = Object.create(null);
function addRecipe(output, pattern, key, count) {
  if (!RECIPE_BOOK[output]) RECIPE_BOOK[output] = [];
  RECIPE_BOOK[output].push({ pattern, key, count: count || 1 });
}
const TIERS = ["dust", "shard", "lumen", "circuit", "prism", "orbit", "titan"];
for (let tierIndex = 0; tierIndex < TIERS.length; tierIndex++) {
  const tier = TIERS[tierIndex];
  const grit = "sc:" + tier + "_grit";
  const gem = "sc:" + tier + "_gem";
  const prevGem = tierIndex > 0 ? "sc:" + TIERS[tierIndex - 1] + "_gem" : null;
  if (tier === "dust") addRecipe(gem, ["FF", "FF"], { F: "sc:dust_fragment" }, 1);
  else addRecipe(gem, ["RR", "RR"], { R: grit }, 1);
  addRecipe(grit, ["G"], { G: gem }, 4);
  addRecipe("sc:" + tier + "_block", ["GGG", "GGG", "GGG"], { G: gem }, 1);
  addRecipe(gem, ["B"], { B: "sc:" + tier + "_block" }, 9);
  addRecipe("sc:" + tier + "_bricks", ["GG", "GG"], { G: gem }, 4);
  addRecipe("sc:" + tier + "_glass", ["GGG", "G G", "GGG"], { G: grit }, 8);
  addRecipe("sc:" + tier + "_lamp", [" G ", "GTG", " G "], { G: gem, T: "minecraft:torch" }, 1);
  addRecipe("sc:" + tier + "_ration", ["G", "B"], { G: grit, B: "minecraft:bread" }, 1);
  addRecipe("sc:" + tier + "_sword", ["G", "G", "S"], { G: gem, S: "minecraft:stick" }, 1);
  addRecipe("sc:" + tier + "_pickaxe", ["GGG", " S ", " S "], { G: gem, S: "minecraft:stick" }, 1);
  addRecipe("sc:" + tier + "_axe", ["GG", "GS", " S"], { G: gem, S: "minecraft:stick" }, 1);
  addRecipe("sc:" + tier + "_shovel", ["G", "S", "S"], { G: gem, S: "minecraft:stick" }, 1);
  addRecipe("sc:" + tier + "_hoe", ["GG", " S", " S"], { G: gem, S: "minecraft:stick" }, 1);
  addRecipe("sc:" + tier + "_helmet", ["GGG", "G G"], { G: gem }, 1);
  addRecipe("sc:" + tier + "_chestplate", ["G G", "GGG", "GGG"], { G: gem }, 1);
  addRecipe("sc:" + tier + "_leggings", ["GGG", "G G", "G G"], { G: gem }, 1);
  addRecipe("sc:" + tier + "_boots", ["G G", "G G"], { G: gem }, 1);
  if (prevGem) addRecipe(gem, ["PPP", "PGP", "PPP"], { P: prevGem, G: "minecraft:gold_ingot" }, 1);
}
addRecipe("sc:dust_fragment", ["GG", "GG"], { G: "sc:dust_grit" }, 1);
addRecipe("sc:relic_mid", ["LL", "LL"], { L: "sc:relic_low" }, 1);
addRecipe("sc:relic_high", ["MM", "MM"], { M: "sc:relic_mid" }, 1);
addRecipe("sc:relic_core", ["HH", "HH"], { H: "sc:relic_high" }, 1);
for (const tier of TIERS) addRecipe("sc:" + tier + "_core", ["GG", "GG"], { G: "sc:" + tier + "_gem" }, 1);
addRecipe("sc:stellar_forge", ["TCT", "RNR", "TCT"], { T: "sc:titan_block", C: "sc:capacitor_bank", R: "sc:rune_altar", N: "sc:star_tile" }, 1);
addRecipe("sc:relic_mid", ["LL", "LL"], { L: "sc:relic_low" }, 1);
addRecipe("sc:relic_high", ["MM", "MM"], { M: "sc:relic_mid" }, 1);
addRecipe("sc:relic_core", ["HH", "HH"], { H: "sc:relic_high" }, 1);
addRecipe("sc:dust_workbench", ["FF", "FF"], { F: "sc:dust_fragment" }, 1);
addRecipe("sc:quest_codex", ["B", "S"], { B: "minecraft:book", S: "sc:shard_gem" }, 1);
addRecipe("sc:repair_gel", ["RRR", "RSR", "RRR"], { R: "sc:dust_grit", S: "minecraft:slime_ball" }, 2);
addRecipe("sc:aether_apple", [" R ", "RAR", " R "], { R: "sc:shard_grit", A: "minecraft:apple" }, 1);
addRecipe("sc:arc_wand", ["  G", " R ", "S  "], { G: "sc:circuit_gem", R: "sc:shard_grit", S: "minecraft:stick" }, 1);
addRecipe("sc:frost_wand", ["  G", " R ", "S  "], { G: "sc:lumen_gem", R: "minecraft:ice", S: "minecraft:stick" }, 1);
addRecipe("sc:solar_wand", ["  G", " R ", "S  "], { G: "sc:prism_gem", R: "minecraft:blaze_powder", S: "minecraft:stick" }, 1);
addRecipe("sc:grave_wand", ["  G", " R ", "S  "], { G: "sc:orbit_gem", R: "minecraft:bone", S: "minecraft:stick" }, 1);
addRecipe("sc:hover_boots", ["L L", "S S"], { L: "sc:lumen_gem", S: "sc:shard_gem" }, 1);
addRecipe("sc:phase_sword", [" C ", " C ", " S "], { C: "sc:circuit_gem", S: "minecraft:stick" }, 1);
addRecipe("sc:phase_pickaxe", ["CCC", " S ", " S "], { C: "sc:circuit_gem", S: "minecraft:stick" }, 1);
addRecipe("sc:node_key", ["  C", " S ", "S  "], { C: "sc:circuit_gem", S: "sc:shard_gem" }, 1);
addRecipe("sc:beacon_seed", ["G", "B"], { G: "sc:titan_gem", B: "minecraft:beacon" }, 1);
addRecipe("sc:charged_cell", [" R ", "RCR", " R "], { R: "minecraft:redstone", C: "sc:circuit_grit" }, 1);
addRecipe("sc:ion_battery", ["C", "G", "C"], { C: "sc:charged_cell", G: "minecraft:gold_ingot" }, 1);
addRecipe("sc:comet_chip", ["G", "Q"], { G: "sc:prism_grit", Q: "minecraft:quartz" }, 1);
addRecipe("sc:rune_ink", ["G", "B"], { G: "sc:shard_grit", B: "minecraft:ink_sac" }, 4);
addRecipe("sc:rune_forging_template", ["STS", "IWI", " S "], { S: "sc:star_thread", T: "sc:titan_gem", I: "sc:rune_ink", W: "sc:ward_stone" }, 1);
addRecipe("sc:rune_stellar", ["TIS", " I "], { T: "sc:titan_gem", I: "sc:rune_ink", S: "sc:star_thread" }, 1);
addRecipe("sc:rune_ward", ["LWI"], { L: "sc:lumen_gem", W: "sc:ward_stone", I: "sc:rune_ink" }, 1);
addRecipe("sc:rune_swift", ["CIS"], { C: "sc:circuit_gem", I: "sc:rune_ink", S: "sc:star_thread" }, 1);
addRecipe("sc:rune_insight", ["PAI", "A  "], { P: "sc:prism_gem", A: "minecraft:amethyst_shard", I: "sc:rune_ink" }, 1);
addRecipe("sc:rune_void", ["ONI", " I "], { O: "sc:orbit_gem", N: "sc:null_flask", I: "sc:rune_ink" }, 1);
addRecipe("sc:echo_bell", ["I", "G"], { I: "minecraft:iron_nugget", G: "sc:lumen_grit" }, 1);
addRecipe("sc:orbit_map", ["P", "M"], { P: "sc:orbit_gem", M: "minecraft:map" }, 1);
addRecipe("sc:broken_relay", ["I", "R"], { I: "minecraft:iron_nugget", R: "minecraft:redstone" }, 1);
addRecipe("sc:pulse_charm", ["G", "I"], { G: "sc:dust_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:ward_charm", ["G", "I"], { G: "sc:lumen_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:haste_charm", ["G", "I"], { G: "sc:circuit_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:glow_charm", ["G", "I"], { G: "sc:prism_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:leap_charm", ["G", "I"], { G: "sc:orbit_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:feast_charm", ["G", "I"], { G: "sc:titan_gem", I: "minecraft:iron_nugget" }, 1);
addRecipe("sc:signal_pylon", ["L", "I", "I"], { L: "sc:lumen_lamp", I: "minecraft:iron_ingot" }, 1);
addRecipe("sc:relay_coil", ["I", "R", "I"], { I: "minecraft:iron_ingot", R: "sc:circuit_gem" }, 1);
addRecipe("sc:capacitor_bank", ["R", "C", "R"], { R: "minecraft:redstone", C: "sc:circuit_block" }, 1);
addRecipe("sc:rune_altar", ["SSS", "WBW", "WWW"], { S: "sc:shard_gem", W: "sc:ward_stone", B: "minecraft:brewing_stand" }, 1);
addRecipe("sc:null_lamp", ["G", "O", "G"], { G: "sc:orbit_glass", O: "sc:orbit_lamp" }, 2);
addRecipe("sc:star_thread", ["S", "S"], { S: "minecraft:string" }, 2);
addRecipe("sc:silk_spool", ["SSS", "S S", "SSS"], { S: "sc:star_thread" }, 1);
addRecipe("sc:null_flask", ["G", "B"], { G: "sc:orbit_glass", B: "minecraft:glass_bottle" }, 1);

// Practical crafting recipes for the previously undocumented machine blocks.
addRecipe("sc:void_grate", ["I I","I I","I I"], {"I":"minecraft:iron_ingot"}, 4);
addRecipe("sc:star_tile", ["Q Q"," S ","Q Q"], {"Q":"minecraft:quartz","S":"sc:star_thread"}, 4);
addRecipe("sc:ion_vent", ["CIC","RCR","CIC"], {"C":"minecraft:copper_ingot","I":"minecraft:iron_ingot","R":"sc:charged_cell"}, 1);
addRecipe("sc:phase_pane_block", ["GCG","GCG","GCG"], {"G":"minecraft:glass_pane","C":"sc:comet_chip"}, 4);
addRecipe("sc:memory_lattice", ["ARA","RIR","ARA"], {"A":"minecraft:amethyst_shard","R":"minecraft:redstone","I":"sc:rune_ink"}, 1);
addRecipe("sc:gravity_plate", ["III","IBI","III"], {"I":"minecraft:iron_ingot","B":"sc:ion_battery"}, 1);
addRecipe("sc:echo_stone", ["SQS","QEQ","SQS"], {"S":"minecraft:stone","Q":"minecraft:quartz","E":"sc:echo_bell"}, 4);
addRecipe("sc:pulse_brick", ["SCS","CSC","SCS"], {"S":"minecraft:stone_bricks","C":"sc:charged_cell"}, 4);
addRecipe("sc:aurora_glass", ["GGG","GPG","GGG"], {"G":"minecraft:glass","P":"sc:prism_grit"}, 8);
addRecipe("sc:scrap_plating", ["INI","ICI","INI"], {"I":"minecraft:iron_ingot","N":"minecraft:iron_nugget","C":"minecraft:copper_ingot"}, 4);
addRecipe("sc:gilded_circuit", ["GRG","RCR","GRG"], {"G":"minecraft:gold_ingot","R":"minecraft:redstone","C":"sc:circuit_grit"}, 1);
addRecipe("sc:helix_pillar", [" Q "," Q "," Q "], {"Q":"minecraft:quartz_block"}, 3);
addRecipe("sc:comet_crate", ["III","ICI","III"], {"I":"minecraft:iron_ingot","C":"sc:comet_chip"}, 1);
addRecipe("sc:filament_mesh", ["S S","SIS","S S"], {"S":"sc:star_thread","I":"minecraft:iron_nugget"}, 4);
addRecipe("sc:ward_stone", ["SRS","RWR","SRS"], {"S":"minecraft:stone_bricks","R":"sc:rune_ink","W":"sc:ward_charm"}, 1);

function jeiRecipeUses(itemId) {
  const uses = [];
  for (const output of Object.keys(RECIPE_BOOK)) {
    const recipes = RECIPE_BOOK[output];
    for (let index = 0; index < recipes.length; index++) {
      const recipe = recipes[index];
      if (Object.keys(recipe.key).some((symbol) => recipe.key[symbol] === itemId)) {
        uses.push({ output, index });
      }
    }
  }
  return uses;
}
function jeiItemIds() {
  const ids = new Set(Object.keys(RECIPE_BOOK));
  for (const output of Object.keys(RECIPE_BOOK)) {
    for (const recipe of RECIPE_BOOK[output]) {
      for (const symbol of Object.keys(recipe.key)) ids.add(recipe.key[symbol]);
    }
  }
  for (const quest of QUESTS) {
    for (const id of questTargetIds(quest)) {
      if (!id.startsWith("sc:") || !MOB_IDS.has(id.slice(3))) ids.add(id);
    }
  }
  ids.add("sc:relic_low");
  ids.add("sc:relic_mid");
  ids.add("sc:relic_high");
  ids.add("sc:relic_core");
  ids.add("sc:archaeology_site");
  for (const id of ["sc:arcane_tome","sc:arcane_essence","sc:arcane_altar","sc:arcane_focus_flame","sc:arcane_focus_frost","sc:arcane_focus_gale","sc:arcane_focus_life","sc:arcane_focus_void"]) ids.add(id);
  for (const artifact of ARTIFACTS) ids.add(artifact.id);
  return [...ids].filter((id) => id && !MOB_IDS.has(id.replace(/^sc:/, "")))
    .sort((a, b) => itemName(a).localeCompare(itemName(b)));
}
function openJeiItem(p, id, returnTo) {
  const recipes = RECIPE_BOOK[id] || [], uses = jeiRecipeUses(id);
  const form = new ActionFormData().title("✦ JEI / " + localizedItemName(p, id).toUpperCase())
    .body("§b" + codexText(p, "itemFile") + "  §8· §f" + localizedItemName(p, id) +
      "\n§7Registry ID：§f" + id +
      "\n\n§a" + codexText(p, "recipeCount") + "：§f" + recipes.length +
      "\n§e" + codexText(p, "usageCount") + "：§f" + uses.length +
      "\n\n§8" + codexText(p, "itemRecipeHint"));
  const actions = [];
  for (let index = 0; index < recipes.length; index++) {
    addItemButton(form, "§aR §f" + codexText(p, "recipeOption") + " " + (index + 1) + "  §8→ §f×" + recipes[index].count, id);
    actions.push({ output:id, index });
  }
  for (const use of uses) {
    addItemButton(form, "§eU §f" + codexText(p, "usedToCraft") + "：§b" + localizedItemName(p, use.output), use.output);
    actions.push({ output:use.output, index:use.index });
  }
  form.button("§8" + codexText(p, "back"));
  showCodexForm(p, form, (selection) => {
    const action = actions[selection];
    if (action) { openJeiRecipe(p, action.output, action.index, id, returnTo); return; }
    if (returnTo) returnTo(); else openJeiCatalog(p, 0, "");
  });
}
function openJeiRecipe(p, output, recipeIndex, returnItem, returnTo) {
  const recipes = RECIPE_BOOK[output] || [];
  const recipe = recipes[recipeIndex];
  if (!recipe) {
    openJeiItem(p, output, returnTo);
    return;
  }
  const form = new ActionFormData()
    .title("✦ " + codexText(p, "recipeArchive"))
    .body("§b" + localizedItemName(p, output) + " §8× §f" + recipe.count +
      "\n§7Recipe " + (recipeIndex + 1) + " / " + recipes.length +
      "\n\n§f" + recipeGridSize(recipe.pattern) + "×" + recipeGridSize(recipe.pattern) + " " + codexText(p, "craftingGrid") + "\n" + recipeGrid(recipe.pattern) +
      "\n\n§8" + codexText(p, "recipeHint"));
  const ingredients = Object.keys(recipe.key);
  for (const symbol of ingredients) {
    const id = recipe.key[symbol];
    addItemButton(form, "§b" + symbol + " §8→ §f" + localizedItemName(p, id), id);
  }
  form.button("§8" + codexText(p, "backItem"));
  showCodexForm(p, form, (selection) => {
    if (selection < ingredients.length) {
      const ingredientId = recipe.key[ingredients[selection]];
      openJeiItem(p, ingredientId, () => openJeiRecipe(p, output, recipeIndex, returnItem, returnTo));
      return;
    }
    openJeiItem(p, returnItem || output, returnTo);
  });
}
function openJeiCatalog(p, page, query) {
  const normalized = String(query || "").trim().toLowerCase();
  const all = jeiItemIds();
  const list = normalized ? all.filter((id) =>
    id.toLowerCase().includes(normalized) || localizedItemName(p, id).toLowerCase().includes(normalized) ||
    itemName(id).toLowerCase().includes(normalized)) : all;
  const pageSize = 12, pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const currentPage = Math.max(0, Math.min(page, pageCount - 1));
  const slice = list.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const form = new ActionFormData().title("✦ " + codexText(p, "catalog"))
    .body("§7" + codexText(p, "catalog") + "  §8· §f" + list.length +
      (normalized ? "\n§b" + codexText(p, "filter") + "：§f" + query : "") +
      "\n§8" + codexText(p, "catalogHint") + "\n§7" + codexText(p, "page") + " " + (currentPage + 1) + " / " + pageCount);
  form.button("§b⌕ " + codexText(p, "search"));
  for (const id of slice) addItemButton(form, "§f" + localizedItemName(p, id), id);
  if (currentPage > 0) form.button("§e" + codexText(p, "previous"));
  if (currentPage + 1 < pageCount) form.button("§e" + codexText(p, "next"));
  form.button("§8" + codexText(p, "backCodex"));
  showCodexForm(p, form, (selection) => {
    if (selection === 0) {
      const search = new ModalFormData().title(codexText(p, "search"))
        .textField(codexText(p, "searchPrompt"), "dust / sc:dust_gem", query || "");
      search.show(p).then((response) => {
        if (!response || response.canceled) { openJeiCatalog(p, currentPage, query); return; }
        openJeiCatalog(p, 0, String(response.formValues && response.formValues[0] || ""));
      }).catch(() => openJeiCatalog(p, currentPage, query));
      return;
    }
    if (selection >= 1 && selection <= slice.length) {
      openJeiItem(p, slice[selection - 1], () => openJeiCatalog(p, currentPage, query));
      return;
    }
    let nav = selection - 1 - slice.length;
    if (currentPage > 0) { if (nav === 0) { openJeiCatalog(p, currentPage - 1, query); return; } nav--; }
    if (currentPage + 1 < pageCount && nav === 0) { openJeiCatalog(p, currentPage + 1, query); return; }
    openCodex(p);
  });
}
function recipeGridSize(pattern) {
  const height = Array.isArray(pattern) ? pattern.length : 0;
  const width = Array.isArray(pattern) ? Math.max(0, ...pattern.map((row) => String(row || "").length)) : 0;
  return height <= 2 && width <= 2 ? 2 : 3;
}
function recipeGrid(pattern) {
  const size = recipeGridSize(pattern), rows = [];
  for (let y = 0; y < size; y++) {
    const cells = [];
    for (let x = 0; x < size; x++) {
      const symbol = pattern[y] && pattern[y][x] ? pattern[y][x] : " ";
      cells.push(symbol === " " ? "§8[ · ]§r" : "§b[ " + symbol + " ]§r");
    }
    rows.push(cells.join(" "));
  }
  return rows.join("\n");
}
const CODEX_CHAPTER_ORDER = [
  "Survival", "Dust tier", "Shard tier", "Lumen tier", "Circuit tier", "Prism tier", "Orbit tier", "Titan tier",
  "Hunting", "Devices", "Machines", "Astral Gateway", "Runic Forging", "Ruin Challenges", "Archaeology", "Stellar Finale", "Arcane Awakening"
];
const INTRO_PAGES = [
  {
    title: "欢迎来到星辉回路",
    body: "§b✦ STELLAR CIRCUIT\n§f奇幻符文 × 轨道科技\n\n§7星辉回路为 Minecraft 基岩版增加一套围绕七级矿物成长的冒险与制作内容。\n\n§f主要内容\n§b• §f7 个矿物等级与资源成长线\n§b• §f18 种原创生物\n§b• §f55 种方块、112 种物品\n§b• §f符文装置、奥术魔法、机械方块、武器与饰品\n§b• §f494 个个人任务目标\n\n§8本章节会介绍内容、制作路线，以及任务书和配方查询的用法。"
  },
  {
    title: "资源成长路线",
    body: "§f七级资源路线\n\n§bⅠ 尘埃 Dust\n§8   ↓\n§bⅡ 碎晶 Shard\n§8   ↓\n§bⅢ 流明 Lumen\n§8   ↓\n§bⅣ 电路 Circuit\n§8   ↓\n§bⅤ 棱镜 Prism\n§8   ↓\n§bⅥ 轨道 Orbit\n§8   ↓\n§bⅦ 泰坦 Titan\n\n§7开采对应矿石获得 Grit，再按配方加工成 Gem，并制作工具、盔甲、食物和建筑材料。高阶阶段继续沿升级配方推进。\n\n§e提示：矿石只会在新生成的区块中出现。"
  },
  {
    title: "制作与探索内容",
    body: "§f资源与装备\n§7每个矿物等级都有对应的矿石、碎粒、宝石、储存方块、砖块、灯、玻璃、食物，以及工具和盔甲。\n\n§f机械与符文\n§7可制作符文祭坛、继电线圈、电容组、信号塔、重力板、记忆晶格等装置与装饰方块。\n\n§f生物与战斗\n§7探索并对抗 Circuit Wisp、Dust Wraith、Prism Beetle、Orbit Drone、Core Titan 等星辉生物。\n\n§f特殊装备与考古\n§7四种法杖、六种护符、悬浮靴，以及古代文物图鉴、随机考古遗迹和旅行考古师。"
  },
  {
    title: "任务书怎么使用",
    body: "§f1. 自动打开任务书\n§7每位玩家开局都会获得一本“Quest Book”，并在进入世界 2 秒后自动打开。关闭后可使用背包中的物品再次打开；也可在启用作弊后运行 /scriptevent sc:questbook open。\n\n§f2. 左侧任务 HUD\n§7左侧会显示已解锁任务和进度。双击潜行键可展开或收起任务列表。\n\n§f3. 选择章节\n§7章节目录显示各章节的完成数量。打开「任务导图」可查看七级资源主线，以及狩猎、机械、装置支线。\n\n§f4. 查看任务\n§7点击任务条目可查看目标、当前进度、完成状态和奖励。任务进度按玩家分别保存。\n\n§f5. 领取奖励\n§7物品任务需要先提交所需物品；行为任务达到目标后会自动完成。任务完成后，点击「领取任务奖励」获取物品与经验。"
  },
  {
    title: "JEI 配方查询",
    body: "§f打开方式\n§7在任务书首页选择「JEI 物品与配方索引」，也可以在任务详情中点击目标物品的 JEI 查询入口。\n\n§f物品档案\n§7搜索物品名称或 ID，打开物品后可以查看它的合成来源，以及哪些配方会用到它。\n\n§f追踪材料\n§7点击配方条目查看 3×3 摆放图；再点击材料，可以继续查看材料本身的配方与用途。\n\n§8这是基于基岩版 Script API 的 JEI 风格查询界面，不是 Java 版 JEI 模组。"
  }
];
function openCodexIntro(p, page) {
  const locale = playerLocale(p);
  const lang = locale === "zh_TW" ? "zh-TW" : locale.split("_")[0];
  const pagesByLang = {
    en: [
      {title:"Welcome to Stellar Circuit",body:"§b✦ STELLAR CIRCUIT\n§fFantasy runes × orbital technology\n\n§7Adds a seven-tier resource progression, exploration, and crafting experience to Minecraft Bedrock.\n\n§fMain features\n§b• §f7 material tiers and progression paths\n§b• §f18 original creatures\n§b• §f55 blocks and 112 items\n§b• §fRune devices, Arcane magic, machines, weapons, and charms\n§b• §f494 individual quest objectives\n\n§8This guide introduces progression, the Codex, and recipe lookup."},
      {title:"Resource progression",body:"§fSeven-tier resource path\n\n§bⅠ Dust\n§8↓\n§bⅡ Shard\n§8↓\n§bⅢ Lumen\n§8↓\n§bⅣ Circuit\n§8↓\n§bⅤ Prism\n§8↓\n§bⅥ Orbit\n§8↓\n§bⅦ Titan\n\n§7Mine ores for Grit, refine it into Gems, then craft tools, armor, food, and building materials.\n\n§eOres generate in newly created chunks only."},
      {title:"Crafting and exploration",body:"§fResources and gear\n§7Every tier includes ore, Grit, Gems, storage blocks, bricks, lamps, glass, food, tools, and armor.\n\n§fMachines and runes\n§7Craft rune altars, relay coils, capacitor banks, signal pylons, gravity plates, memory lattices, and more.\n\n§fCreatures and combat\n§7Explore and fight Stellar creatures such as Circuit Wisp, Dust Wraith, Prism Beetle, Orbit Drone, and Core Titan.\n\n§fSpecial equipment and archaeology\n§7Four wands, six charms, Hover Boots, an ancient Artifact Catalog, Archaeological Ruins, and travelling archaeologists."},
      {title:"Quest Book & Submission Rules",body:"§f1. Automatic Quest Book\n§7Each player receives one physical Quest Book at the start. It opens automatically 2 seconds after joining; use the item in your inventory or use /scriptevent sc:questbook open with cheats enabled.\n\n§f2. Quest HUD\n§7Unlocked quests and progress appear on the left. Double-tap Sneak to expand or collapse the list.\n\n§f3. Choose chapters and quests\n§7Review objectives, progress, and rewards in the chapter list or quest map.\n\n§f4. Important: item submission\n§eHaving an item in your inventory does NOT complete a quest. Open the relevant quest and press Submit Items. Items are consumed and progress is recorded only after you press that button.\n\n§f5. Claim rewards manually\n§7After submitting the required amount, press Claim Quest Reward. Action-based quests also require manual reward claiming."},
      {title:"JEI Recipe Lookup",body:"§fOpen the index\n§7Choose JEI Item & Recipe Index on the Codex home page, or open a recipe link from a quest.\n\n§fRecipe display\n§7Shaped recipes show their exact 2×2 or 3×3 crafting grid. Empty slots are preserved and letters correspond to the ingredient list.\n\n§fFollow ingredients\n§7Select an ingredient to inspect its own recipes and uses.\n\n§8This is a Bedrock Script API recipe browser inspired by JEI, not the Java Edition JEI mod."}
    ],
    zh: [
      {title:"欢迎来到星辉回路",body:"§b✦ STELLAR CIRCUIT\n§f奇幻符文 × 轨道科技\n\n§7星辉回路为 Minecraft 基岩版增加一套围绕七级矿物成长的冒险与制作内容。\n\n§f主要内容\n§b• §f7 个矿物等级与资源成长线\n§b• §f18 种原创生物\n§b• §f55 种方块、112 种物品\n§b• §f符文装置、机械方块、武器与饰品\n§b• §f494 个个人任务目标\n\n§8本导览将介绍内容、成长路线、任务书和配方查询。"},
      {title:"资源成长路线",body:"§f七级资源路线\n\n§bⅠ 尘埃 Dust\n§8↓\n§bⅡ 碎晶 Shard\n§8↓\n§bⅢ 流明 Lumen\n§8↓\n§bⅣ 电路 Circuit\n§8↓\n§bⅤ 棱镜 Prism\n§8↓\n§bⅥ 轨道 Orbit\n§8↓\n§bⅦ 泰坦 Titan\n\n§7开采矿石获得碎粒，再加工成宝石，用于制作工具、盔甲、食物和建筑材料。\n\n§e提示：矿石只会在新生成的区块中出现。"},
      {title:"制作与探索内容",body:"§f资源与装备\n§7每个等级都有矿石、碎粒、宝石、储存方块、砖块、灯、玻璃、食物、工具和盔甲。\n\n§f机械与符文\n§7制作符文祭坛、继电线圈、电容组、信号塔、重力板和记忆晶格等装置。\n\n§f生物与战斗\n§7探索并对抗 Circuit Wisp、Dust Wraith、Prism Beetle、Orbit Drone 和 Core Titan 等星辉生物。\n\n§f特殊装备\n§7四种法杖、六种护符、悬浮靴及其他功能道具。"},
      {title:"任务书与提交规则",body:"§f1. 自动打开星辉任务书\n§7每位玩家开局都会获得一本“Quest Book”，并在进入世界 2 秒后自动打开。关闭后可使用背包中的物品再次打开；也可在启用作弊后运行 /scriptevent sc:questbook open。\n\n§f2. 左侧任务 HUD\n§7左侧会显示已解锁任务和进度。双击潜行键可展开或收起任务列表。\n\n§f3. 选择章节与任务\n§7通过章节目录或任务导图查看目标、进度和奖励。\n\n§f4. 重要规则：物品提交制\n§e获得物品不等于完成任务！背包里有物品不会自动计入。必须进入对应任务详情，主动点击「提交物品」，系统才会扣除物品并记录进度。\n\n§f5. 手动领取奖励\n§7提交数量达到要求后，任务完成。还必须点击「领取任务奖励」，奖励才会发放。"},
      {title:"JEI 配方查询",body:"§f打开索引\n§7在任务书首页选择「JEI 物品与配方索引」，也可以从任务详情直接打开配方。\n\n§f配方显示\n§7有序配方会显示准确的 2×2 或 3×3 工作台网格，空格会保留，字母对应下方材料列表。\n\n§f追踪材料\n§7点击材料可继续查看它自己的配方与用途。\n\n§8这是基于基岩版 Script API 的 JEI 风格配方查询界面，并非 Java 版 JEI 模组。"}
    ],
    "zh-TW": [
      {title:"歡迎來到星輝迴路",body:"§b✦ STELLAR CIRCUIT\n§f奇幻符文 × 軌道科技\n\n§7星輝迴路為 Minecraft 基岩版增加一套圍繞七級礦物成長的冒險與製作內容。\n\n§f主要內容\n§b• §f7 個礦物等級與資源成長線\n§b• §f18 種原創生物\n§b• §f55 種方塊、112 種物品\n§b• §f符文裝置、機械方塊、武器與護符\n§b• §f494 個個人任務目標\n\n§8本導覽將介紹內容、成長路線、任務書和配方查詢。"},
      {title:"資源成長路線",body:"§f七級資源路線\n\n§bⅠ 塵埃 Dust\n§8↓\n§bⅡ 碎晶 Shard\n§8↓\n§bⅢ 流明 Lumen\n§8↓\n§bⅣ 電路 Circuit\n§8↓\n§bⅤ 稜鏡 Prism\n§8↓\n§bⅥ 軌道 Orbit\n§8↓\n§bⅦ 泰坦 Titan\n\n§7開採礦石取得碎粒，再加工成寶石，用來製作工具、盔甲、食物和建築材料。\n\n§e提示：礦石只會在新生成的區塊中出現。"},
      {title:"製作與探索內容",body:"§f資源與裝備\n§7每個等級都有礦石、碎粒、寶石、儲存方塊、磚塊、燈、玻璃、食物、工具和盔甲。\n\n§f機械與符文\n§7製作符文祭壇、繼電線圈、電容組、訊號塔、重力板和記憶晶格等裝置。\n\n§f生物與戰鬥\n§7探索並對抗 Circuit Wisp、Dust Wraith、Prism Beetle、Orbit Drone 和 Core Titan 等星輝生物。\n\n§f特殊裝備\n§7四種法杖、六種護符、懸浮靴及其他功能道具。"},
      {title:"任務書與提交規則",body:"§f1. 自動開啟星輝任務書\n§7每位玩家開局都會獲得一本「Quest Book」，並在進入世界 2 秒後自動開啟。關閉後可使用背包中的物品再次開啟；也可在啟用作弊後執行 /scriptevent sc:questbook open。\n\n§f2. 左側任務 HUD\n§7左側會顯示已解鎖任務與進度。雙擊潛行鍵可展開或收起任務列表。\n\n§f3. 選擇章節與任務\n§7透過章節目錄或任務導圖查看目標、進度和獎勵。\n\n§f4. 重要規則：物品提交制\n§e取得物品不等於完成任務！背包中的物品不會自動計入。必須進入任務詳情並點擊「提交物品」，系統才會扣除物品並記錄進度。\n\n§f5. 手動領取獎勵\n§7提交數量達到要求後，還必須點擊「領取任務獎勵」才會發放獎勵。"},
      {title:"JEI 配方查詢",body:"§f開啟索引\n§7在任務書首頁選擇「JEI 物品與配方索引」，也可以從任務詳情直接開啟配方。\n\n§f配方顯示\n§7有序配方會顯示正確的 2×2 或 3×3 工作台網格，空格會保留，字母對應下方材料列表。\n\n§f追蹤材料\n§7點擊材料即可繼續查看它自己的配方與用途。\n\n§8這是以基岩版 Script API 製作的 JEI 風格配方查詢介面，並非 Java 版 JEI 模組。"}
    ],
    ja: [
      {title:"Stellar Circuitへようこそ",body:"§b✦ STELLAR CIRCUIT\n§f幻想ルーン × 軌道テクノロジー\n\n§7Minecraft Bedrockに7段階の鉱石進行、冒険、クラフトを追加します。\n\n§f主なコンテンツ\n§b• §f7段階の資源と成長ルート\n§b• §f18種類のオリジナル生物\n§b• §f55種類のブロック、112種類のアイテム\n§b• §fルーン装置、機械、武器、チャーム\n§b• §f494個の個人クエスト\n\n§8このガイドでは進行、Codex、レシピ検索を紹介します。"},
      {title:"資源の進行ルート",body:"§f7段階の資源ルート\n\n§bⅠ Dust\n§8↓\n§bⅡ Shard\n§8↓\n§bⅢ Lumen\n§8↓\n§bⅣ Circuit\n§8↓\n§bⅤ Prism\n§8↓\n§bⅥ Orbit\n§8↓\n§bⅦ Titan\n\n§7鉱石を採掘してGritを入手し、Gemに加工して道具、防具、食料、建材を作ります。\n\n§e鉱石は新しく生成されたチャンクにのみ出現します。"},
      {title:"クラフトと探索",body:"§f資源と装備\n§7各段階に鉱石、Grit、Gem、ブロック、レンガ、ランプ、ガラス、食料、道具、防具があります。\n\n§f機械とルーン\n§7ルーン祭壇、リレーコイル、コンデンサーバンク、信号塔、重力プレート、メモリーラティスなどを作成できます。\n\n§f生物と戦闘\n§7Circuit Wisp、Dust Wraith、Prism Beetle、Orbit Drone、Core Titanなどを探索して戦います。\n\n§f特殊装備\n§74種類の杖、6種類のチャーム、ホバーブーツなど。"},
      {title:"Codexとアイテム提出ルール",body:"§f1. Quest Bookの自動表示\n§7各プレイヤーは開始時にQuest Bookを1冊受け取り、ワールド参加から2秒後に自動で開きます。閉じた後はインベントリ内のアイテム、またはチート有効時に /scriptevent sc:questbook open で再度開けます。\n\n§f2. クエストHUD\n§7左側に解放済みクエストと進行状況が表示されます。スニークを2回タップすると展開・折りたたみできます。\n\n§f3. チャプターとクエストを選択\n§7目標、進行状況、報酬を確認できます。\n\n§f4. 重要：アイテム提出制\n§eアイテムを所持しているだけでは完了しません。該当クエストを開き、「アイテムを提出」を押してください。提出時に所持品から消費され、進行状況に反映されます。\n\n§f5. 報酬を手動で受け取る\n§7必要数を提出した後、「クエスト報酬を受け取る」を押してください。"},
      {title:"JEIレシピ検索",body:"§f一覧を開く\n§7CodexのホームからJEIアイテム・レシピ一覧を開くか、クエスト詳細のレシピリンクを選択します。\n\n§fレシピ表示\n§7レシピは正確な2×2または3×3の作業台グリッドで表示されます。空きマスも保持され、文字は下の素材一覧に対応します。\n\n§f素材を追跡\n§7素材を選択すると、その素材のレシピと用途を確認できます。\n\n§8Bedrock Script APIによるJEI風ブラウザーであり、Java版JEI modではありません。"}
    ]
  };
  const pages = pagesByLang[lang] || pagesByLang.en;
  const current = Math.max(0, Math.min(page, pages.length - 1));
  const entry = pages[current];
  const labels = {
    en:{title:"✦ 00 · Introduction",prev:"§e← Previous",next:"§eNext →",map:"§b✦ Open Quest Map",jei:"§b⌕ Open JEI Index",back:"§8Back to chapters"},
    zh:{title:"✦ 00 · 导览章节",prev:"§e← 上一页",next:"§e下一页 →",map:"§b✦ 打开任务导图",jei:"§b⌕ 打开 JEI 配方索引",back:"§8返回章节目录"},
    "zh-TW":{title:"✦ 00 · 導覽章節",prev:"§e← 上一頁",next:"§e下一頁 →",map:"§b✦ 開啟任務導圖",jei:"§b⌕ 開啟 JEI 配方索引",back:"§8返回章節目錄"},
    ja:{title:"✦ 00 · ガイド",prev:"§e← 前へ",next:"§e次へ →",map:"§b✦ クエストマップ",jei:"§b⌕ JEIレシピ一覧",back:"§8チャプター一覧へ戻る"}
  };
  const text = labels[lang] || labels.en;
  const form = new ActionFormData().title(text.title)
    .body("§7STELLAR CIRCUIT / " + (lang === "en" ? "INTRODUCTION" : lang === "ja" ? "ガイド" : "導覽") +
      "\n§f" + entry.title + "  §8· §b" + (current + 1) + " / " + pages.length + "\n\n" + entry.body);
  if (current > 0) form.button(text.prev);
  if (current + 1 < pages.length) form.button(text.next);
  form.button(text.map);
  form.button(text.jei);
  form.button(text.back);
  showCodexForm(p, form, (selection) => {
    let nav = selection;
    if (current > 0) { if (nav === 0) { openCodexIntro(p, current - 1); return; } nav--; }
    if (current + 1 < pages.length) { if (nav === 0) { openCodexIntro(p, current + 1); return; } nav--; }
    if (nav === 0) { openCodexMap(p); return; }
    if (nav === 1) { openJeiCatalog(p, 0, ""); return; }
    openCodex(p);
  });
}
function mapNode(p, chapter, mask) {
  const list = chapterQuestList(chapter);
  const done = list.filter((q) => mask[q[0]] === "1").length;
  const mark = done === list.length ? "§f●" : "§5●";
  return mark + " §f" + chapterLabel(p, chapter) + " §8" + done + "/" + list.length;
}
function openCodexMap(p) {
  const mask = maskOf(p);
  const chapters = CODEX_CHAPTER_ORDER.filter((chapter) => QUESTS.some((q) => q[5] === chapter));
  const main = chapters.filter((chapter) => ["Survival","Dust tier","Shard tier","Lumen tier","Circuit tier","Prism tier","Orbit tier","Titan tier"].includes(chapter));
  const side = chapters.filter((chapter) => !main.includes(chapter));
  const graph = [];
  main.forEach((chapter, index) => {
    graph.push("[" + mapNode(p, chapter, mask) + "]");
    if (index < main.length - 1) {
      const chapterDone = chapterQuestList(chapter).every((q) => mask[q[0]] === "1");
      graph.push((chapterDone ? "§f" : "§8") + "       │\n" + (chapterDone ? "§f" : "§8") + "       ▼");
    }
  });
  if (side.length) {
    const sideLineColor = main.length && chapterQuestList(main[0]).every((q) => mask[q[0]] === "1") ? "§f" : "§8";
    graph.push(sideLineColor + "       ├──────── " + mapNode(p, side[0], mask));
    for (let i = 1; i < side.length; i++) graph.push(sideLineColor + "       " + (i === side.length - 1 ? "└" : "├") + "──────── " + mapNode(p, side[i], mask));
  }
  const form = new ActionFormData().title("✦ " + codexText(p, "map"))
    .body("§7STELLAR CIRCUIT · " + codexText(p, "progress") + "\n\n§b" + codexText(p, "mapMain") +
      "\n" + graph.join("\n") + "\n\n§f● " + codexText(p, "mapComplete") +
      "   §5● " + codexText(p, "mapPartial") + "   §8│ " + codexText(p, "mapLocked") +
      "\n§7" + codexText(p, "mapHint"));
  for (const chapter of chapters) {
    const list = QUESTS.filter((q) => q[5] === chapter);
    const done = list.filter((q) => mask[q[0]] === "1").length;
    addItemButton(form, (done === list.length ? "§a✓ " : done > 0 ? "§e◐ " : "§7◇ ") +
      chapterLabel(p, chapter) + "  §7" + done + "/" + list.length, questItemIcon(list[0]));
  }
  form.button(codexText(p, "backIntro"));
  showCodexForm(p, form, (selection) => {
    if (selection < chapters.length) { openCodexChapter(p, chapters[selection], 0); return; }
    openCodexIntro(p, 0);
  });
}

function openCodex(p) {
  claimedMaskOf(p);
  const mask = maskOf(p), done = completedCount(mask);
  const chapters = [...new Set(QUESTS.map((q) => q[5]))];
  const orderedChapters = CODEX_CHAPTER_ORDER.filter((chapter) => chapters.includes(chapter));
  const form = new ActionFormData().title("✦ STELLAR QUEST BOOK")
    .body("§b✦ §fSTELLAR CIRCUIT\n§7" + codexText(p, "progress") + "  §b" + done + " §8/ §f" + TOTAL + "\n" + progressBar(done, TOTAL, 16));
  form.button(codexText(p, "intro") + "\n§7" + codexText(p, "introDesc"));
  form.button(codexText(p, "map") + "\n§7" + codexText(p, "mapDesc"));
  form.button(codexText(p, "jei") + "\n§7" + codexText(p, "jeiDesc"));
  form.button(codexText(p, "relic") + "\n§7" + codexText(p, "relicDesc"));
  form.button(playerLocale(p)==="zh_TW" ? "§d文物圖鑑\n§7查看已發現的六件古代文物" : playerLocale(p).startsWith("zh") ? "§d文物图鉴\n§7查看已发现的六件古代文物" : playerLocale(p).startsWith("ja") ? "§d遺物図鑑\n§7発見した6種類の古代遺物" : "§dArtifact Catalog\n§7Review six discovered ancient artifacts");
  form.button("语言 / Language");
  for (const chapter of orderedChapters) {
    const list = QUESTS.filter((q) => q[5] === chapter);
    const count = list.filter((q) => mask[q[0]] === "1").length;
    addItemButton(form, (count === list.length ? "§a✓ " : "§f") + chapterLabel(p, chapter) +
      "\n§7" + count + " / " + list.length + " " + codexText(p, "completed"), questItemIcon(list[0]));
  }
  showCodexForm(p, form, (selection) => {
    if (selection === 0) { openCodexIntro(p, 0); return; }
    if (selection === 1) { openCodexMap(p); return; }
    if (selection === 2) { openJeiCatalog(p, 0, ""); return; }
    if (selection === 3) { openRelicCoreExchange(p); return; }
    if (selection === 4) { openArtifactCatalog(p); return; }
    if (selection === 5) { openLanguageSettings(p); return; }
    openCodexChapter(p, orderedChapters[selection - 6], 0);
  });
}
function chapterLabel(p, chapter) {
  const lang = playerLocale(p);
  if (lang.startsWith("ja")) {
    const labels = {"Survival":"00 · サバイバル入門","Dust tier":"Ⅰ · ダスト","Shard tier":"Ⅱ · シャード","Lumen tier":"Ⅲ · ルーメン","Circuit tier":"Ⅳ · サーキット","Prism tier":"Ⅴ · プリズム","Orbit tier":"Ⅵ · オービット","Titan tier":"Ⅶ · タイタン","Hunting":"生物図鑑","Machines":"機械記録","Devices":"ルーン装置","Astral Gateway":"星輝異界","Runic Forging":"ルーン鍛造","Ruin Challenges":"遺跡チャレンジ","Archaeology":"考古学図鑑","Stellar Finale":"Ⅺ · ステラの終章","Arcane Awakening":"秘術の目覚め"};
    return labels[chapter] || chapter;
  }
  if (lang.startsWith("zh")) {
    const labels = {"Survival":"00 · 生存入门","Dust tier":"Ⅰ · 尘埃符文","Shard tier":"Ⅱ · 碎晶符文","Lumen tier":"Ⅲ · 流明符文","Circuit tier":"Ⅳ · 星辉回路","Prism tier":"Ⅴ · 棱镜节点","Orbit tier":"Ⅵ · 轨道阶段","Titan tier":"Ⅶ · 泰坦核心","Hunting":"生物图鉴","Machines":"机械档案","Devices":"符文装置","Astral Gateway":"星辉异界","Runic Forging":"符文锻造","Ruin Challenges":"遗迹挑战","Archaeology":"考古图鉴","Stellar Finale":"Ⅺ · 星辉终章","Arcane Awakening":"奥术觉醒"};
    if(lang==="zh_TW"&&chapter==="Archaeology")return "考古圖鑑";
    return labels[chapter] || chapter;
  }
  if (chapter === "Arcane Awakening") return lang.startsWith("ja") ? "秘術の目覚め" : lang === "zh_TW" ? "奧術覺醒" : lang.startsWith("zh") ? "奥术觉醒" : "Arcane Awakening";
  if (chapter === "Stellar Finale") return lang.startsWith("ja") ? "Ⅺ · ステラの終章" : lang.startsWith("zh") ? (lang === "zh_TW" ? "Ⅺ · 星輝終章" : "Ⅺ · 星辉终章") : "Ⅺ · Stellar Finale";
  return chapter;
}
function openCodexChapter(p, chapter, page) {
  const mask = maskOf(p), list = chapterQuestList(chapter);
  const pageSize = 12, pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const slice = list.slice(page * pageSize, (page + 1) * pageSize);
  const done = list.filter((q) => mask[q[0]] === "1").length;
  const form = new ActionFormData().title("✦ " + chapterLabel(p, chapter))
    .body("§7" + codexText(p, "chapterArchive") + "  §b" + done + " §8/ §f" + list.length + " " + codexText(p, "completed") +
      "\n" + progressBar(done, list.length, 14) + "\n§f● " + codexText(p, "mapComplete") + "   §5● " + codexText(p, "mapPartial") +
      "\n§8│ " + codexText(p, "mapLocked") + "\n§7" + codexText(p, "chapterHint") +
      "\n§7" + codexText(p, "page") + " " + (page + 1) + " / " + pageCount);
  for (let questIndex = 0; questIndex < slice.length; questIndex++) {
    const q = slice[questIndex];
    const absoluteIndex = page * pageSize + questIndex;
    const completed = mask[q[0]] === "1";
    const previous = absoluteIndex > 0 ? list[absoluteIndex - 1] : null;
    const lineColor = previous && mask[previous[0]] === "1" ? "§f" : "§8";
    const current = Math.min(questProgressValue(p, inventoryCounts(p), q), q[3]);
    const node = completed ? "§f●" : "§5●";
    const line = previous ? lineColor + "│ " : "";
    const label = line + node + " §7#" + String(absoluteIndex + 1).padStart(3, "0") +
      " §f" + questDescription(p, q) + "\n" + (completed ? "§f" + codexText(p, "completed") : "§7" + current + " / " + q[3]);
    addItemButton(form, label, questItemIcon(q));
  }
  if (page > 0) form.button("§e" + codexText(p, "previous"));
  if (page + 1 < pageCount) form.button("§e" + codexText(p, "next"));
  form.button("§8" + codexText(p, "backChapters"));
  showCodexForm(p, form, (selection) => {
    if (selection < slice.length) { openCodexQuest(p, slice[selection], chapter, page); return; }
    let nav = selection - slice.length;
    if (page > 0) { if (nav === 0) { openCodexChapter(p, chapter, page - 1); return; } nav--; }
    if (page + 1 < pageCount && nav === 0) { openCodexChapter(p, chapter, page + 1); return; }
    openCodex(p);
  });
}
function normalizeLocale(raw) {
  const value = String(raw || "en_US").replace(/-/g, "_");
  if (/^zh_(CN|Hans|SG)$/i.test(value)) return "zh_CN";
  if (/^zh_(TW|HK|Hant|MO)$/i.test(value)) return "zh_TW";
  if (/^ja/i.test(value)) return "ja_JP";
  if (/^en/i.test(value)) return "en_US";
  return value;
}
function playerLocale(p) {
  // A saved player choice takes priority, allowing localization even on clients
  // where automatic locale detection is unavailable.
  try {
    const override = p.getDynamicProperty("sc:locale_override");
    if (typeof override === "string" && override !== "auto") return normalizeLocale(override);
  } catch (e) {}
  try {
    return normalizeLocale(p.clientSystemInfo.locale);
  } catch (e) {
    return "en_US";
  }
}
function openLanguageSettings(p) {
  const form = new ActionFormData()
    .title("✦ Language / 语言")
    .body("选择任务书显示语言。自动模式会读取 Minecraft 客户端语言。\nChoose the Codex language. Automatic follows the Minecraft client language.");
  form.button("自动跟随游戏语言 / Automatic");
  form.button("简体中文");
  form.button("繁體中文");
  form.button("English");
  form.button("日本語");
  form.button("返回 / Back");
  const values = ["auto", "zh_CN", "zh_TW", "en_US", "ja_JP"];
  showCodexForm(p, form, (selection) => {
    if (selection === 5) { openCodex(p); return; }
    try { p.setDynamicProperty("sc:locale_override", values[selection]); } catch (e) {}
    openCodex(p);
  });
}
const CODEX_TEXT = {
  en: {
    intro:"✦ 00 · Introduction", map:"✦ Quest Map", jei:"⌕ JEI Item & Recipe Index", relic:"✧ Relic Core Exchange",
    introDesc:"Mod content, progression, and Codex instructions", mapDesc:"Seven-tier progression and side branches",
    jeiDesc:"Search items, recipes, and uses", relicDesc:"Submit one relic core for a large random reward",
    progress:"Global progress", chapter:"Chapter archive", task:"Task description", submitted:"Submitted progress",
    statusDone:"✓ Completed", statusActive:"◇ In progress", reward:"Quest reward", rewardClaimed:"Reward claimed.",
    rewardReady:"Quest complete. Claim your reward.", submitRule:"Submit items manually in the Codex. Items in your inventory do not count automatically.",
    behaviorRule:"Complete the required in-game action, then claim your reward manually.", submit:"⬇ Submit items (consumes inventory items)",
    claim:"✦ Claim quest reward", back:"← Back to quest list", submitNone:"No eligible items to submit, or this objective is already fully submitted.",
    submittedMsg:"Submitted", taskDone:"Quest complete! You can now claim the reward.", partial:"You can submit the remaining items later.",
    relicTitle:"✦ Relic Core Exchange", relicBody:"A Relic Core is a valuable token left by an ancient civilization.\n\nRequired: 1 Relic Core\nHeld: {count}\n\nSubmitting it consumes the core and grants a large random reward. Rewards have Common, Rare, Epic, and Legendary tiers.",
    relicSubmit:"Submit 1 core and draw a reward", relicMissing:"You do not have a Relic Core.", relicWon:"Relic Core submitted! Reward tier: ",
    introRuleTitle:"Important rule: item submission", introRuleBody:"Obtaining an item does NOT complete a quest. Open the Stellar Codex, enter the relevant quest, and press Submit Items. The system only consumes items after you press that button. Submit the required amount before claiming the quest reward.",
    questHave:"Submit {n} × {item}.", questAll:"Submit one of each: {items}.", questKill:"Defeat {n} × {item}.", questKillAny:"Defeat {n} Stellar creatures.", questPlace:"Place {n} × {item}.", questEat:"Consume {n} × {item}.", questWand:"Land {n} hits with {item}.",
    incomplete:"Not completed", completed:"Completed",
    mapMain:"MAIN PROGRESSION TREE", mapComplete:"completed", mapPartial:"not completed", mapLocked:"locked / inactive link", mapHint:"Select a chapter node below to open its quest list. Bright nodes and links indicate completed progress.", backIntro:"← Back to introduction", viewRecipe:"View recipe", viewUses:"View uses", itemFile:"Item file", craftingGrid:"crafting grid", recipeArchive:"Recipe archive", outputCount:"Output count", letterKey:"letters match the ingredient list", recipeHint:"Select an ingredient below to inspect its own recipes and uses.", noRecipe:"No crafting recipe is recorded for this item.", chapterArchive:"Chapter archive", chapterHint:"Select a quest node to inspect its objective and reward.", page:"Page",
    recipeCount:"Crafting recipes", usageCount:"Uses", itemRecipeHint:"Choose a recipe to see its exact grid, or select a use to inspect where this item is needed.", recipeOption:"Recipe", usedToCraft:"Used to craft", catalog:"Item and recipe index", filter:"Filter", catalogHint:"Select an item to inspect its recipes and uses.", search:"Search / filter items", searchPrompt:"Enter an item name or ID", previous:"← Previous page", next:"Next page →", backCodex:"← Back to Stellar Codex", viewRecipe:"View recipe", viewUses:"View uses", itemFile:"Item file", unrecordedRecipe:"No recipe recorded", claimToast:"Quest reward claimed!", backChapters:"← Back to chapters", nextRecipe:"Next recipe", backItem:"← Back to item file",
  },
  zh: {
    intro:"✦ 00 · 导览章节", map:"✦ 任务导图", jei:"⌕ JEI 物品与配方索引", relic:"✧ 文物核心兑奖",
    introDesc:"模组内容、成长路线与任务书说明", mapDesc:"查看七级资源主线与支线", jeiDesc:"搜索物品、查看配方与用途", relicDesc:"提交一个文物核心，领取大量随机奖励",
    progress:"全局进度", chapter:"章节档案", task:"任务说明", submitted:"已提交进度", statusDone:"✓ 已完成", statusActive:"◇ 进行中",
    reward:"任务奖励", rewardClaimed:"奖励已领取。", rewardReady:"任务已完成，请领取奖励。", submitRule:"请在任务书中主动提交物品；背包持有不会自动完成。",
    behaviorRule:"完成对应游戏行为后，还需要手动领取奖励。", submit:"⬇ 提交物品（从背包扣除）", claim:"✦ 领取任务奖励", back:"← 返回任务列表",
    submitNone:"没有可提交的任务物品，或该任务已经提交完毕。", submittedMsg:"已提交", taskDone:"任务完成！现在可以领取奖励。", partial:"剩余物品可以之后继续提交。",
    relicTitle:"✦ 文物核心兑奖", relicBody:"文物核心是古代文明留下的高价值凭证。\n\n需要提交：1 个文物核心\n当前持有：{count}\n\n提交后会消耗核心，并随机获得大量资源。奖励分为普通、稀有、史诗和传说等级。",
    relicSubmit:"提交 1 个核心并抽取奖励", relicMissing:"你没有可提交的文物核心。", relicWon:"文物核心已提交！获得奖励等级：",
    introRuleTitle:"重要规则：物品提交制", introRuleBody:"获得物品不等于完成任务！请打开星辉宝典，进入对应任务详情，点击「提交物品」。只有点击按钮后，系统才会扣除物品并记录提交进度。达到要求后，还需要手动领取任务奖励。",
    questHave:"提交 {n} 个{item}。", questAll:"分别提交以下物品各 1 个：{items}。", questKill:"击败 {n} 个{item}。", questKillAny:"击败 {n} 个星辉生物。", questPlace:"放置 {n} 个{item}。", questEat:"食用 {n} 个{item}。", questWand:"使用{item}命中 {n} 次。",
    incomplete:"尚未完成", completed:"已完成",
    mapMain:"资源成长主线", mapComplete:"已完成（浅色）", mapPartial:"未完成（深色）", mapLocked:"未点亮的连线", mapHint:"选择下方章节节点进入任务导图。节点代表任务，连线表示前后顺序；完成前一任务后，连线点亮。", backIntro:"← 返回导览章节", viewRecipe:"查看合成配方", viewUses:"查看物品用途", itemFile:"物品档案", craftingGrid:"工作台合成网格", recipeArchive:"配方档案", outputCount:"产出数量", letterKey:"字母对应下方材料列表", recipeHint:"点击下方材料，可以继续查看该材料的配方与用途。", noRecipe:"当前物品没有收录可展示的合成配方。", chapterArchive:"章节档案", chapterHint:"选择任务节点查看目标、进度和奖励。", page:"第",
    recipeCount:"可合成配方", usageCount:"用途", itemRecipeHint:"选择配方查看准确的工作台网格，也可以选择用途查看该物品参与制作的物品。", recipeOption:"合成配方", usedToCraft:"用于制作", catalog:"物品与配方索引", filter:"筛选", catalogHint:"选择物品查看它的合成配方和用途。", search:"搜索 / 筛选物品", searchPrompt:"输入物品名称或 ID", previous:"← 上一页", next:"下一页 →", backCodex:"← 返回星辉图鉴", viewRecipe:"查看合成配方", viewUses:"查看物品用途", itemFile:"物品档案", unrecordedRecipe:"尚未收录配方", claimToast:"任务奖励已领取！", backChapters:"← 返回章节目录", nextRecipe:"查看另一种配方", backItem:"← 返回物品档案",
  },
  ja: {
    intro:"✦ 00 · ガイド", map:"✦ クエストマップ", jei:"⌕ JEI アイテム・レシピ一覧", relic:"✧ 遺物コア交換",
    introDesc:"コンテンツ、進行ルート、Codexの使い方", mapDesc:"7段階の進行とサイドクエスト", jeiDesc:"アイテム、レシピ、用途を検索", relicDesc:"遺物コアを1個提出して大量のランダム報酬を獲得",
    progress:"全体の進行度", chapter:"チャプター記録", task:"クエスト説明", submitted:"提出済み", statusDone:"✓ 完了", statusActive:"◇ 進行中",
    reward:"クエスト報酬", rewardClaimed:"報酬を受け取り済み。", rewardReady:"クエスト完了。報酬を受け取ってください。", submitRule:"インベントリに所持しているだけでは完了しません。Codexからアイテムを手動で提出してください。",
    behaviorRule:"必要なゲーム内行動を達成した後、報酬を手動で受け取ってください。", submit:"⬇ アイテムを提出（所持品から消費）", claim:"✦ クエスト報酬を受け取る", back:"← クエスト一覧へ戻る",
    submitNone:"提出できるアイテムがないか、すでに提出済みです。", submittedMsg:"提出済み", taskDone:"クエスト完了！報酬を受け取れます。", partial:"残りのアイテムは後から提出できます。",
    relicTitle:"✦ 遺物コア交換", relicBody:"遺物コアは古代文明が残した貴重な証です。\n\n必要数：遺物コア 1個\n所持数：{count}\n\n提出するとコアを消費し、大量のランダム報酬を獲得します。",
    relicSubmit:"コアを1個提出して報酬を抽選", relicMissing:"遺物コアを持っていません。", relicWon:"遺物コアを提出しました。報酬ランク：",
    introRuleTitle:"重要ルール：アイテム提出制", introRuleBody:"アイテムを入手しただけではクエストは完了しません。Stellar Codexで該当クエストを開き、「アイテムを提出」を押してください。提出後、報酬を手動で受け取れます。",
    questHave:"{item} を {n} 個提出する。", questAll:"次のアイテムを各1個提出する：{items}。", questKill:"{item} を {n} 体倒す。", questKillAny:"星輝の生物を {n} 体倒す。", questPlace:"{item} を {n} 個設置する。", questEat:"{item} を {n} 個食べる。", questWand:"{item} で {n} 回攻撃を命中させる。",
    incomplete:"未完了", completed:"完了",
    mapMain:"メイン進行ルート", mapComplete:"完了（明色）", mapPartial:"未完了（暗色）", mapLocked:"未点灯の接続線", mapHint:"チャプターノードを選択してクエストマップを開きます。ノードはクエスト、線は順序を示します。", backIntro:"← ガイドへ戻る", viewRecipe:"レシピを見る", viewUses:"用途を見る", itemFile:"アイテム情報", craftingGrid:"作業台クラフトグリッド", recipeArchive:"レシピ記録", outputCount:"完成数", letterKey:"文字は下の素材一覧に対応", recipeHint:"素材を選択すると、その素材のレシピと用途を確認できます。", noRecipe:"このアイテムのクラフトレシピは登録されていません。", chapterArchive:"チャプター記録", chapterHint:"ノードを選択して目標、進行状況、報酬を確認します。", page:"ページ",
    recipeCount:"クラフトレシピ", usageCount:"用途", itemRecipeHint:"レシピを選択すると正確なグリッドを表示します。用途を選ぶと使用先を確認できます。", recipeOption:"レシピ", usedToCraft:"クラフトに使用", catalog:"アイテム・レシピ一覧", filter:"絞り込み", catalogHint:"アイテムを選択してレシピと用途を確認します。", search:"アイテムを検索", searchPrompt:"アイテム名またはIDを入力", previous:"← 前のページ", next:"次のページ →", backCodex:"← Codexへ戻る", viewRecipe:"レシピを見る", viewUses:"用途を見る", itemFile:"アイテム情報", unrecordedRecipe:"レシピ未登録", claimToast:"クエスト報酬を受け取りました！", backChapters:"← チャプター一覧へ戻る", nextRecipe:"次のレシピ", backItem:"← アイテム情報へ戻る",
  },
  "zh-TW": {
    intro:"✦ 00 · 導覽章節", map:"✦ 任務導圖", jei:"⌕ JEI 物品與配方索引", relic:"✧ 文物核心兌換",
    introDesc:"模組內容、成長路線與任務書說明", mapDesc:"查看七級資源主線與支線", jeiDesc:"搜尋物品、查看配方與用途", relicDesc:"提交一個文物核心，領取大量隨機獎勵",
    progress:"全域進度", chapter:"章節檔案", task:"任務說明", submitted:"已提交進度", statusDone:"✓ 已完成", statusActive:"◇ 進行中",
    reward:"任務獎勵", rewardClaimed:"獎勵已領取。", rewardReady:"任務已完成，請領取獎勵。", submitRule:"請在任務書中主動提交物品；背包持有不會自動完成。",
    behaviorRule:"完成對應遊戲行為後，還需要手動領取獎勵。", submit:"⬇ 提交物品（從背包扣除）", claim:"✦ 領取任務獎勵", back:"← 返回任務列表",
    submitNone:"沒有可提交的任務物品，或該任務已經提交完畢。", submittedMsg:"已提交", taskDone:"任務完成！現在可以領取獎勵。", partial:"剩餘物品可以之後繼續提交。",
    relicTitle:"✦ 文物核心兌換", relicBody:"文物核心是古代文明留下的高價值憑證。\n\n需要提交：1 個文物核心\n目前持有：{count}\n\n提交後會消耗核心，並隨機獲得大量資源。",
    relicSubmit:"提交 1 個核心並抽取獎勵", relicMissing:"你沒有可提交的文物核心。", relicWon:"文物核心已提交！獲得獎勵等級：",
    introRuleTitle:"重要規則：物品提交制", introRuleBody:"獲得物品不等於完成任務！請開啟星輝寶典，進入對應任務詳情，點擊「提交物品」。只有點擊按鈕後，系統才會扣除物品並記錄提交進度。達到要求後，還需要手動領取任務獎勵。",
    questHave:"提交 {n} 個{item}。", questAll:"分別提交以下物品各 1 個：{items}。", questKill:"擊敗 {n} 個{item}。", questKillAny:"擊敗 {n} 個星輝生物。", questPlace:"放置 {n} 個{item}。", questEat:"食用 {n} 個{item}。", questWand:"使用{item}命中 {n} 次。",
    incomplete:"尚未完成", completed:"已完成",
    mapMain:"資源成長主線", mapComplete:"已完成（淺色）", mapPartial:"未完成（深色）", mapLocked:"未點亮的連線", mapHint:"選擇下方章節節點進入任務導圖。節點代表任務，連線表示前後順序；完成前一任務後，連線點亮。",
    backIntro:"← 返回導覽章節", viewRecipe:"查看合成配方", viewUses:"查看物品用途", itemFile:"物品檔案", craftingGrid:"工作台合成網格", recipeArchive:"配方檔案", outputCount:"產出數量", letterKey:"字母對應下方材料列表", recipeHint:"點擊下方材料，可以繼續查看該材料的配方與用途。", noRecipe:"目前物品沒有收錄可顯示的合成配方。",
    chapterArchive:"章節檔案", chapterHint:"選擇任務節點查看目標、進度和獎勵。", page:"第",
    recipeCount:"可合成配方", usageCount:"用途", itemRecipeHint:"選擇配方查看正確的工作台網格，也可以選擇用途查看此物品參與製作的物品。", recipeOption:"合成配方", usedToCraft:"用於製作", catalog:"物品與配方索引", filter:"篩選", catalogHint:"選擇物品查看它的合成配方和用途。", search:"搜尋 / 篩選物品", searchPrompt:"輸入物品名稱或 ID", previous:"← 上一頁", next:"下一頁 →", backCodex:"← 返回星輝圖鑑", viewRecipe:"查看合成配方", viewUses:"查看物品用途", itemFile:"物品檔案", unrecordedRecipe:"尚未收錄配方", claimToast:"任務獎勵已領取！", backChapters:"← 返回章節目錄", nextRecipe:"查看另一種配方", backItem:"← 返回物品檔案",
  }
};
function codexText(p, key) {
  const locale = playerLocale(p);
  const lang = locale === "zh_TW" ? "zh-TW" : locale.split("_")[0];
  const table = CODEX_TEXT[lang] || CODEX_TEXT.en;
  return table[key] || CODEX_TEXT.en[key] || key;
}
function localizedItemName(p, id) {
  const locale = playerLocale(p);
  const lang = locale === "zh_TW" ? "zh-TW" : locale.split("_")[0];
  const tierNames = {
    en:["Dust","Shard","Lumen","Circuit","Prism","Orbit","Titan"],
    zh:["尘埃","碎晶","流明","电路","棱镜","轨道","泰坦"],
    "zh-TW":["塵埃","碎晶","流明","電路","稜鏡","軌道","泰坦"],
    ja:["ダスト","シャード","ルーメン","サーキット","プリズム","オービット","タイタン"]
  };
  const suffixes = {
    en:{grit:"Grit",gem:"Gem",block:"Block",bricks:"Bricks",glass:"Glass",lamp:"Lamp",ration:"Ration",sword:"Sword",pickaxe:"Pickaxe",axe:"Axe",shovel:"Shovel",hoe:"Hoe",helmet:"Helmet",chestplate:"Chestplate",leggings:"Leggings",boots:"Boots"},
    zh:{grit:"碎粒",gem:"宝石",block:"方块",bricks:"砖块",glass:"玻璃",lamp:"灯",ration:"口粮",sword:"剑",pickaxe:"镐",axe:"斧",shovel:"铲",hoe:"锄",helmet:"头盔",chestplate:"胸甲",leggings:"护腿",boots:"靴"},
    "zh-TW":{grit:"碎粒",gem:"寶石",block:"方塊",bricks:"磚塊",glass:"玻璃",lamp:"燈",ration:"口糧",sword:"劍",pickaxe:"鎬",axe:"斧",shovel:"鏟",hoe:"鋤",helmet:"頭盔",chestplate:"胸甲",leggings:"護腿",boots:"靴"},
    ja:{grit:"グリット",gem:"ジェム",block:"ブロック",bricks:"レンガ",glass:"ガラス",lamp:"ランプ",ration:"食料",sword:"ソード",pickaxe:"ツルハシ",axe:"斧",shovel:"シャベル",hoe:"クワ",helmet:"ヘルメット",chestplate:"チェストプレート",leggings:"レギンス",boots:"ブーツ"}
  };
  const key = tierNames[lang] ? lang : "en";
  const m = /^sc:(dust|shard|lumen|circuit|prism|orbit|titan)_(grit|gem|block|bricks|glass|lamp|ration|sword|pickaxe|axe|shovel|hoe|helmet|chestplate|leggings|boots)$/.exec(id || "");
  if (m) {
    const index = ["dust","shard","lumen","circuit","prism","orbit","titan"].indexOf(m[1]);
    return tierNames[key][index] + " " + (suffixes[key][m[2]] || m[2]);
  }
  const vanillaNames = {
    "minecraft:oak_log":{en:"Oak Logs",zh:"橡木原木","zh-TW":"橡木原木",ja:"オークの原木"},
    "minecraft:oak_planks":{en:"Oak Planks",zh:"橡木木板","zh-TW":"橡木木材",ja:"オークの板材"},
    "minecraft:stick":{en:"Sticks",zh:"木棍","zh-TW":"木棒",ja:"棒"},
    "minecraft:crafting_table":{en:"Crafting Table",zh:"工作台","zh-TW":"工作台",ja:"作業台"},
    "minecraft:wooden_pickaxe":{en:"Wooden Pickaxe",zh:"木镐","zh-TW":"木鎬",ja:"木のツルハシ"},
    "minecraft:cobblestone":{en:"Cobblestone",zh:"圆石","zh-TW":"鵝卵石",ja:"丸石"},
    "minecraft:furnace":{en:"Furnace",zh:"熔炉","zh-TW":"熔爐",ja:"かまど"},
    "minecraft:stone_pickaxe":{en:"Stone Pickaxe",zh:"石镐","zh-TW":"石鎬",ja:"石のツルハシ"},
    "minecraft:coal":{en:"Coal",zh:"煤炭","zh-TW":"煤炭",ja:"石炭"},
    "minecraft:torch":{en:"Torches",zh:"火把","zh-TW":"火把",ja:"松明"},
    "minecraft:raw_copper":{en:"Raw Copper",zh:"粗铜","zh-TW":"粗銅",ja:"銅の原石"},
    "minecraft:copper_ingot":{en:"Copper Ingots",zh:"铜锭","zh-TW":"銅錠",ja:"銅インゴット"},
    "minecraft:raw_iron":{en:"Raw Iron",zh:"粗铁","zh-TW":"粗鐵",ja:"鉄の原石"},
    "minecraft:iron_ingot":{en:"Iron Ingots",zh:"铁锭","zh-TW":"鐵錠",ja:"鉄インゴット"},
    "minecraft:iron_pickaxe":{en:"Iron Pickaxe",zh:"铁镐","zh-TW":"鐵鎬",ja:"鉄のツルハシ"},
    "minecraft:iron_sword":{en:"Iron Sword",zh:"铁剑","zh-TW":"鐵劍",ja:"鉄の剣"},
    "minecraft:shield":{en:"Shield",zh:"盾牌","zh-TW":"盾牌",ja:"盾"},
    "minecraft:raw_gold":{en:"Raw Gold",zh:"粗金","zh-TW":"粗金",ja:"金の原石"},
    "minecraft:gold_ingot":{en:"Gold Ingots",zh:"金锭","zh-TW":"金錠",ja:"金インゴット"},
    "minecraft:redstone":{en:"Redstone Dust",zh:"红石粉","zh-TW":"紅石粉",ja:"レッドストーンダスト"},
    "minecraft:lapis_lazuli":{en:"Lapis Lazuli",zh:"青金石","zh-TW":"青金石",ja:"ラピスラズリ"},
    "minecraft:diamond":{en:"Diamonds",zh:"钻石","zh-TW":"鑽石",ja:"ダイヤモンド"},
    "minecraft:diamond_pickaxe":{en:"Diamond Pickaxe",zh:"钻石镐","zh-TW":"鑽石鎬",ja:"ダイヤモンドのツルハシ"},
    "minecraft:obsidian":{en:"Obsidian",zh:"黑曜石","zh-TW":"黑曜石",ja:"黒曜石"},
    "minecraft:flint_and_steel":{en:"Flint and Steel",zh:"打火石","zh-TW":"打火石",ja:"火打石と打ち金"},
    "minecraft:blaze_rod":{en:"Blaze Rods",zh:"烈焰棒","zh-TW":"烈焰棒",ja:"ブレイズロッド"},
    "minecraft:quartz":{en:"Nether Quartz",zh:"下界石英","zh-TW":"地獄石英",ja:"ネザークォーツ"},
    "minecraft:ancient_debris":{en:"Ancient Debris",zh:"远古残骸","zh-TW":"遠古遺骸",ja:"古代の残骸"},
    "minecraft:netherite_ingot":{en:"Netherite Ingot",zh:"下界合金锭","zh-TW":"獄髓錠",ja:"ネザライトインゴット"}
  };
  if (vanillaNames[id]) return vanillaNames[id][key] || vanillaNames[id].en;
  const known = {
    "sc:relic_low":{en:"Weathered Relic",zh:"低级文物","zh-TW":"低級文物",ja:"風化した遺物"},
    "sc:relic_mid":{en:"Ancient Relic",zh:"中级文物","zh-TW":"中級文物",ja:"古代の遺物"},
    "sc:relic_high":{en:"Stellar Relic",zh:"高级文物","zh-TW":"高級文物",ja:"星輝の遺物"},
    "sc:relic_core":{en:"Relic Core",zh:"文物核心","zh-TW":"文物核心",ja:"遺物コア"},
    "sc:artifact_sun_disc":{en:"Sun Disc",zh:"太阳圆盘","zh-TW":"太陽圓盤",ja:"太陽の円盤"},
    "sc:artifact_orbit_chart":{en:"Orbit Chart",zh:"轨道星图","zh-TW":"軌道星圖",ja:"軌道星図"},
    "sc:artifact_memory_shard":{en:"Memory Shard",zh:"记忆碎片","zh-TW":"記憶碎片",ja:"記憶の欠片"},
    "sc:artifact_prism_seal":{en:"Prism Seal",zh:"棱镜封印","zh-TW":"稜鏡封印",ja:"プリズムの封印"},
    "sc:artifact_void_crown":{en:"Void Crown",zh:"虚空王冠","zh-TW":"虛空王冠",ja:"虚空の王冠"},
    "sc:artifact_stellar_compass":{en:"Stellar Compass",zh:"星辉罗盘","zh-TW":"星輝羅盤",ja:"星輝の羅針盤"},
    "sc:archaeology_site":{en:"Archaeology Dig Site",zh:"古代考古挖掘点","zh-TW":"古代考古挖掘點",ja:"古代の発掘地点"},
    "sc:arcane_tome":{en:"Arcane Tome",zh:"奥术魔法书","zh-TW":"奧術魔法書",ja:"秘術の魔導書"},
    "sc:arcane_essence":{en:"Arcane Essence",zh:"奥术精华","zh-TW":"奧術精華",ja:"秘術の精髄"},
    "sc:arcane_altar":{en:"Arcane Altar",zh:"奥术祭坛","zh-TW":"奧術祭壇",ja:"秘術の祭壇"},
    "sc:arcane_focus_flame":{en:"Flame Focus",zh:"烈焰媒介","zh-TW":"烈焰媒介",ja:"炎のフォーカス"},
    "sc:arcane_focus_frost":{en:"Frost Focus",zh:"寒霜媒介","zh-TW":"寒霜媒介",ja:"氷のフォーカス"},
    "sc:arcane_focus_gale":{en:"Gale Focus",zh:"疾风媒介","zh-TW":"疾風媒介",ja:"風のフォーカス"},
    "sc:arcane_focus_life":{en:"Life Focus",zh:"生命媒介","zh-TW":"生命媒介",ja:"生命のフォーカス"},
    "sc:arcane_focus_void":{en:"Void Focus",zh:"虚空媒介","zh-TW":"虛空媒介",ja:"虚空のフォーカス"}, "sc:dust_core":{en:"Dust Core",zh:"尘埃核心","zh-TW":"塵埃核心",ja:"ダストコア"}, "sc:shard_core":{en:"Shard Core",zh:"碎晶核心","zh-TW":"碎晶核心",ja:"シャードコア"}, "sc:lumen_core":{en:"Lumen Core",zh:"流明核心","zh-TW":"流明核心",ja:"ルーメンコア"}, "sc:circuit_core":{en:"Circuit Core",zh:"电路核心","zh-TW":"電路核心",ja:"サーキットコア"}, "sc:prism_core":{en:"Prism Core",zh:"棱镜核心","zh-TW":"稜鏡核心",ja:"プリズムコア"}, "sc:orbit_core":{en:"Orbit Core",zh:"轨道核心","zh-TW":"軌道核心",ja:"オービットコア"}, "sc:titan_core":{en:"Titan Core",zh:"泰坦核心","zh-TW":"泰坦核心",ja:"タイタンコア"}, "sc:stellar_forge":{en:"Stellar Forge",zh:"星辉铸造台","zh-TW":"星輝鑄造台",ja:"ステラ鍛造台"}, "sc:stellar_core":{en:"Stellar Core",zh:"星辉之核","zh-TW":"星輝之核",ja:"ステラコア"},
    "sc:dust_fragment":{en:"Dust Fragment",zh:"尘埃碎片","zh-TW":"塵埃碎片",ja:"ダストの欠片"},
    "sc:dust_workbench":{en:"Dust Workbench",zh:"尘埃工作台","zh-TW":"塵埃工作台",ja:"ダスト作業台"},
    "sc:repair_gel":{en:"Repair Gel",zh:"修复凝胶","zh-TW":"修復凝膠",ja:"修復ジェル"},
    "sc:node_key":{en:"Node Key",zh:"节点钥匙","zh-TW":"節點鑰匙",ja:"ノードキー"},
    "sc:aether_apple":{en:"Aether Apple",zh:"以太苹果","zh-TW":"以太蘋果",ja:"エーテルアップル"},
    "sc:hover_boots":{en:"Hover Boots",zh:"悬浮靴","zh-TW":"懸浮靴",ja:"ホバーブーツ"},
    "sc:arc_wand":{en:"Arc Wand",zh:"奥术法杖","zh-TW":"奧術法杖",ja:"アークワンド"},
    "sc:frost_wand":{en:"Frost Wand",zh:"寒冰法杖","zh-TW":"寒冰法杖",ja:"フロストワンド"},
    "sc:solar_wand":{en:"Solar Wand",zh:"太阳法杖","zh-TW":"太陽法杖",ja:"ソーラーワンド"},
    "sc:grave_wand":{en:"Grave Wand",zh:"墓影法杖","zh-TW":"墓影法杖",ja:"グレイヴワンド"},
    "sc:pulse_charm":{en:"Pulse Charm",zh:"脉冲护符","zh-TW":"脈衝護符",ja:"パルスチャーム"},
    "sc:ward_charm":{en:"Ward Charm",zh:"守护护符","zh-TW":"守護護符",ja:"守護チャーム"},
    "sc:haste_charm":{en:"Haste Charm",zh:"急速护符","zh-TW":"急速護符",ja:"加速チャーム"},
    "sc:glow_charm":{en:"Glow Charm",zh:"辉光护符","zh-TW":"輝光護符",ja:"発光チャーム"},
    "sc:leap_charm":{en:"Leap Charm",zh:"跃迁护符","zh-TW":"躍遷護符",ja:"跳躍チャーム"},
    "sc:feast_charm":{en:"Feast Charm",zh:"盛宴护符","zh-TW":"盛宴護符",ja:"饗宴チャーム"},
    "sc:phase_sword":{en:"Phase Sword",zh:"相位剑","zh-TW":"相位劍",ja:"位相の剣"},
    "sc:phase_pickaxe":{en:"Phase Pickaxe",zh:"相位镐","zh-TW":"相位鎬",ja:"位相のツルハシ"},
    "sc:beacon_seed":{en:"Beacon Seed",zh:"信标种子","zh-TW":"信標種子",ja:"ビーコンシード"},
    "sc:orbit_map":{en:"Orbit Map",zh:"轨道地图","zh-TW":"軌道地圖",ja:"軌道マップ"},
    "sc:broken_relay":{en:"Broken Relay",zh:"损坏的继电器","zh-TW":"損壞的繼電器",ja:"壊れたリレー"},
    "sc:charged_cell":{en:"Charged Cell",zh:"充能电池","zh-TW":"充能電池",ja:"充電セル"},
    "sc:rune_ink":{en:"Rune Ink",zh:"符文墨水","zh-TW":"符文墨水",ja:"ルーンインク"},
    "sc:rune_forging_template":{en:"Rune Forging Template",zh:"符文锻造模板","zh-TW":"符文鍛造模板",ja:"ルーン鍛造テンプレート"},
    "sc:rune_stellar":{en:"Stellar Rune",zh:"星辉符文","zh-TW":"星輝符文",ja:"星輝のルーン"},
    "sc:rune_ward":{en:"Ward Rune",zh:"守护符文","zh-TW":"守護符文",ja:"守護のルーン"},
    "sc:rune_swift":{en:"Swift Rune",zh:"迅捷符文","zh-TW":"迅捷符文",ja:"迅速のルーン"},
    "sc:rune_insight":{en:"Insight Rune",zh:"洞察符文","zh-TW":"洞察符文",ja:"洞察のルーン"},
    "sc:rune_void":{en:"Void Rune",zh:"虚空符文","zh-TW":"虛空符文",ja:"虚空のルーン"},
    "sc:silk_spool":{en:"Silk Spool",zh:"丝线卷轴","zh-TW":"絲線捲軸",ja:"シルクスプール"},
    "sc:ion_battery":{en:"Ion Battery",zh:"离子电池","zh-TW":"離子電池",ja:"イオンバッテリー"},
    "sc:comet_chip":{en:"Comet Chip",zh:"彗星芯片","zh-TW":"彗星晶片",ja:"彗星チップ"},
    "sc:star_thread":{en:"Star Thread",zh:"星辰丝线","zh-TW":"星辰絲線",ja:"星の糸"},
    "sc:null_flask":{en:"Null Flask",zh:"虚无烧瓶","zh-TW":"虛無燒瓶",ja:"ヌルフラスコ"},
    "sc:echo_bell":{en:"Echo Bell",zh:"回声铃","zh-TW":"回聲鈴",ja:"エコーベル"},
    "sc:circuit_wisp":{en:"Circuit Wisp",zh:"电路微灵","zh-TW":"電路微靈",ja:"サーキットウィスプ"},
    "sc:forge_sentinel":{en:"Forge Sentinel",zh:"锻造哨卫","zh-TW":"鍛造哨衛",ja:"鍛造の番人"},
    "sc:lumen_moth":{en:"Lumen Moth",zh:"流明飞蛾","zh-TW":"流明飛蛾",ja:"ルーメンモス"},
    "sc:shard_crawler":{en:"Shard Crawler",zh:"碎晶爬虫","zh-TW":"碎晶爬蟲",ja:"シャードクローラー"},
    "sc:rune_stalker":{en:"Rune Stalker",zh:"符文潜行者","zh-TW":"符文潛行者",ja:"ルーンストーカー"},
    "sc:plasma_bat":{en:"Plasma Bat",zh:"等离子蝙蝠","zh-TW":"等離子蝙蝠",ja:"プラズマバット"},
    "sc:node_guardian":{en:"Node Guardian",zh:"节点守卫","zh-TW":"節點守衛",ja:"ノードガーディアン"},
    "sc:dust_wraith":{en:"Dust Wraith",zh:"尘埃幽魂","zh-TW":"塵埃幽魂",ja:"ダストレイス"},
    "sc:coil_serpent":{en:"Coil Serpent",zh:"线圈蛇","zh-TW":"線圈蛇",ja:"コイルサーペント"},
    "sc:prism_beetle":{en:"Prism Beetle",zh:"棱镜甲虫","zh-TW":"稜鏡甲蟲",ja:"プリズムビートル"},
    "sc:orbit_drone":{en:"Orbit Drone",zh:"轨道无人机","zh-TW":"軌道無人機",ja:"軌道ドローン"},
    "sc:core_titan":{en:"Core Titan",zh:"核心泰坦","zh-TW":"核心泰坦",ja:"コアタイタン"},
    "sc:filament_leech":{en:"Filament Leech",zh:"纤维水蛭","zh-TW":"纖維水蛭",ja:"フィラメントリーチ"},
    "sc:aurora_sprite":{en:"Aurora Sprite",zh:"极光精灵","zh-TW":"極光精靈",ja:"オーロラスプライト"},
    "sc:scrap_golem":{en:"Scrap Golem",zh:"废料傀儡","zh-TW":"廢料傀儡",ja:"スクラップゴーレム"},
    "sc:comet_hound":{en:"Comet Hound",zh:"彗星猎犬","zh-TW":"彗星獵犬",ja:"コメットハウンド"},
    "sc:void_moth":{en:"Void Moth",zh:"虚空飞蛾","zh-TW":"虛空飛蛾",ja:"ヴォイドモス"},
    "sc:helix_sentry":{en:"Helix Sentry",zh:"螺旋哨兵","zh-TW":"螺旋哨兵",ja:"ヘリックスセントリー"},
    "sc:archaeologist":{en:"Travelling Archaeologist",zh:"旅行考古师","zh-TW":"旅行考古師",ja:"旅する考古学者"}
  };
  if (known[id]) return known[id][key] || known[id].en;
  return itemName(id);
}
function questDescription(p, q) {
  const item = (id) => localizedItemName(p, id);
  const locale = playerLocale(p);
  if (q[1] === "rune_upgrade") return locale.startsWith("zh") ? "强化已镶嵌符文 " + q[3] + " 次。" : locale.startsWith("ja") ? "装備中のルーンを " + q[3] + " 回強化する。" : "Upgrade equipped runes " + q[3] + " times.";
  if (q[1] === "ruin_find") return locale.startsWith("zh") ? "发现一座随机生成的多房间大型遗迹。" : locale.startsWith("ja") ? "ランダム生成された複数部屋の大遺跡を発見する。" : "Discover a randomly generated multi-room Grand Ruin.";
  if (q[1] === "core_forge") return locale.startsWith("zh") ? "在星辉锻炉中锻造星辉核心。" : locale.startsWith("ja") ? "ステラフォージでステラコアを鍛造する。" : "Forge the Stellar Core at the Stellar Forge.";
  if (q[1] === "archaeology_ruin") return locale === "zh_TW" ? "發現並探索 " + q[3] + " 座隨機生成的考古遺跡。" : locale.startsWith("zh") ? "发现并探索 " + q[3] + " 座随机生成的考古遗迹。" : locale.startsWith("ja") ? "ランダム生成された考古遺跡を " + q[3] + " か所発見する。" : "Discover " + q[3] + " randomly generated Archaeological Ruins.";
  if (q[1] === "archaeology_dig") return locale === "zh_TW" ? "挖掘 " + q[3] + " 個考古挖掘點。" : locale.startsWith("zh") ? "挖掘 " + q[3] + " 个考古挖掘点。" : locale.startsWith("ja") ? "考古発掘地点を " + q[3] + " か所発掘する。" : "Excavate " + q[3] + " archaeological dig sites.";
  if (q[1] === "archaeologist_trade") return locale === "zh_TW" ? "與旅行考古師完成 " + q[3] + " 次交易。" : locale.startsWith("zh") ? "与旅行考古师完成 " + q[3] + " 次交易。" : locale.startsWith("ja") ? "旅する考古学者と " + q[3] + " 回取引する。" : "Complete " + q[3] + " trades with travelling archaeologists.";
  if (q[1] === "artifact") return locale.startsWith("zh") ? "发现并登记文物：" + item(q[2]) + "。" : locale.startsWith("ja") ? "遺物を発見して登録する：" + item(q[2]) + "。" : "Discover and register: " + item(q[2]) + ".";
  if (q[1] === "artifact_all") return locale === "zh_TW" ? "收集並登記全部六件獨特文物。" : locale.startsWith("zh") ? "收集并登记全部六件独特文物。" : locale.startsWith("ja") ? "6 種類すべての遺物を収集・登録する。" : "Collect and register all six unique artifacts.";
  if (q[1] === "region" && q[2] === "archive") return locale.startsWith("zh") ? "探索星辉异界中的三层星辉档案遗迹。" : locale.startsWith("ja") ? "星輝異界にある三階建ての星輝アーカイブを探索する。" : "Explore the three-floor Astral Archive in the Astral Realm.";
  if (q[1] === "arcane_learn") { const names = {fire:["烈焰","烈焰","烈焰","Flame"],frost:["寒霜","寒霜","寒霜","Frost"],gale:["疾风","疾風","疾風","Gale"],life:["生命","生命","生命","Life"],void:["虚空","虛空","虛空","Void"]}; const n=names[q[2]]||[q[2],q[2],q[2],q[2]]; return locale.startsWith("ja") ? n[3]+"魔法を研究する。" : locale==="zh_TW" ? "研究"+n[2]+"魔法。" : locale.startsWith("zh") ? "研究"+n[0]+"魔法。" : "Research "+n[3]+" magic."; }
  if (q[1] === "arcane_cast") return locale==="zh_TW" ? (q[2]==="any"?"施放任意法術 ":"施放對應法術 ")+q[3]+" 次。" : locale.startsWith("zh") ? (q[2]==="any"?"施放任意法术 ":"施放对应法术 ")+q[3]+" 次。" : locale.startsWith("ja") ? (q[2]==="any"?"任意の呪文を":"対応する呪文を")+q[3]+"回詠唱する。" : "Cast "+(q[2]==="any"?"any spell":"the "+q[2]+" spell")+" "+q[3]+" times.";
  if (q[1] === "arcane_synergy") return locale==="zh_TW" ? "裝備至少兩種不同符文時施放魔法 "+q[3]+" 次。" : locale.startsWith("zh") ? "装备至少两种不同符文时施放魔法 "+q[3]+" 次。" : locale.startsWith("ja") ? "異なるルーンを2種類以上装備して呪文を"+q[3]+"回詠唱する。" : "Cast magic with at least two different runes equipped "+q[3]+" times.";
  const lang = playerLocale(p).split("_")[0];
  const templateKey = q[1] === "have" ? "questHave" : q[1] === "have_all" ? "questAll" :
    q[1] === "kill" ? "questKill" : q[1] === "killany" ? "questKillAny" :
    q[1] === "place" ? "questPlace" : q[1] === "eat" ? "questEat" : "questWand";
  let target = q[1] === "have_all" ? q[2].split(",").map(item).join(lang === "zh" ? "、" : ", ") : item(q[2]);
  return codexText(p, templateKey).replace("{n}", String(q[3])).replace("{item}", target).replace("{items}", target);
}
function openCodexQuest(p, q, chapter, page) {
  const mask = maskOf(p);
  if (chapter === "Survival") {
    const ordered = chapterQuestList("Survival");
    const index = ordered.findIndex((entry) => entry[0] === q[0]);
    if (index > 0 && mask[ordered[index - 1][0]] !== "1") {
      p.sendMessage(playerLocale(p).startsWith("zh") ? "§e请先完成上一项生存任务，再继续下一步。" : playerLocale(p).startsWith("ja") ? "§e先に前のサバイバル目標を完了してください。" : "§eComplete the previous survival objective first.");
      openCodexChapter(p, "Survival", 0);
      return;
    }
  }
  if (chapter === "Dust tier") {
    const legacyProgress = chapterQuestList("Dust tier").some((entry) => mask[entry[0]] === "1");
    const survivalDone = chapterQuestList("Survival").every((entry) => mask[entry[0]] === "1");
    if (!legacyProgress && !survivalDone) {
      p.sendMessage(playerLocale(p).startsWith("zh") ? "§e请先完成「生存入门」章节，再开启尘埃符文成长线。" : playerLocale(p).startsWith("ja") ? "§e「サバイバル入門」を完了してからダストの進行を始めてください。" : "§eComplete Survival Introduction before starting Dust progression.");
      openCodexChapter(p, "Survival", 0);
      return;
    }
  }
  const completed = mask[q[0]] === "1";
  const counts = inventoryCounts(p);
  const value = questProgressValue(p, counts, q);
  const progress = Math.min(value, q[3]);
  const reward = CHAPTER_REWARDS[chapter] || ["sc:dust_grit", 1, 1];
  const status = completed ? "§a" + codexText(p, "completed") : "§e" + codexText(p, "incomplete");
  const ids = questTargetIds(q);
  const claimed = claimedMaskOf(p)[q[0]] === "1";
  const needsSubmission = q[1] === "have" || q[1] === "have_all";
  const form = new ActionFormData()
    .title("✦ " + codexText(p, "task") + "  #" + String(q[0] + 1).padStart(3, "0"))
    .body("§b" + chapterLabel(p, chapter) +
      "\n\n§f" + codexText(p, "task") + "\n§7" + questDescription(p, q) +
      "\n\n§f" + codexText(p, "submitted") + "\n§b" + progress + " §8/ §f" + q[3] + "\n" + progressBar(progress, q[3], 12) +
      "\n\n§f" + codexText(p, "statusDone") + " / " + codexText(p, "statusActive") + "  " + status +
      "\n\n§6" + codexText(p, "reward") + "\n§f+" + reward[1] + " " + localizedItemName(p, reward[0]) + "  §8+ §f" + reward[2] + " XP" +
      (completed ? (claimed ? "\n\n§a" + codexText(p, "rewardClaimed") : "\n\n§e" + codexText(p, "rewardReady")) :
        (needsSubmission ? "\n\n§e" + codexText(p, "submitRule") : "\n\n§8" + codexText(p, "behaviorRule"))));
  const canOpenItem = ids.length && q[1] !== "kill" && q[1] !== "killany" && q[1] !== "eat" && q[1] !== "place" && q[1] !== "wand";
  const recipeTargets = canOpenItem ? ids.filter((id) =>
    (RECIPE_BOOK[id] && RECIPE_BOOK[id].length) || jeiRecipeUses(id).length) : [];
  if (recipeTargets.length) {
    for (const id of recipeTargets) addItemButton(form, "§b✦ " + codexText(p, RECIPE_BOOK[id] && RECIPE_BOOK[id].length ? "viewRecipe" : "viewUses") + " §f" + localizedItemName(p, id), id);
  } else if (canOpenItem) {
    addItemButton(form, "§7" + codexText(p, "itemFile") + "  §f" + localizedItemName(p, ids[0]) + " §8(" + codexText(p, "unrecordedRecipe") + ")", ids[0]);
  }
  const submitButtonIndex = recipeTargets.length + (canOpenItem && !recipeTargets.length ? 1 : 0);
  const claimButtonIndex = submitButtonIndex + (needsSubmission && !completed ? 1 : 0);
  if (needsSubmission && !completed) {
    form.button(codexText(p, "submit"));
  }
  if (completed && !claimed) form.button(codexText(p, "claim"));
  form.button(codexText(p, "back"));
  showCodexForm(p, form, (selection) => {
    if (selection < recipeTargets.length) {
      if (RECIPE_BOOK[recipeTargets[selection]] && RECIPE_BOOK[recipeTargets[selection]].length) {
        openCodexRecipe(p, recipeTargets[selection], 0, null, q, chapter, page);
      } else {
        openJeiItem(p, recipeTargets[selection], () => openCodexQuest(p, q, chapter, page));
      }
      return;
    }
    if (!recipeTargets.length && canOpenItem && selection === 0) {
      openCodexItemInfo(p, ids[0], q, chapter, page);
      return;
    }
    if (needsSubmission && !completed && selection === submitButtonIndex) {
      const result = submitQuestItems(p, q);
      if (result.changed <= 0) {
        p.sendMessage("§c" + codexText(p, "submitNone"));
      } else {
        p.sendMessage("§a" + codexText(p, "submittedMsg") + " " + result.changed + " " + (playerLocale(p).startsWith("zh") ? "个物品。" : "items. ") + (result.complete ? " §e" + codexText(p, "taskDone") : " §7" + codexText(p, "partial")));
      }
      openCodexQuest(p, q, chapter, page);
      return;
    }
    if (completed && !claimed && selection === claimButtonIndex) {
      if (claimQuestReward(p, q)) p.sendMessage("§a" + codexText(p, "claimToast"));
      openCodexQuest(p, q, chapter, page);
      return;
    }
    openCodexChapter(p, chapter, page);
  });
}
function openCodexItemInfo(p, id, q, chapter, page) {
  const form = new ActionFormData()
    .title("✦ " + codexText(p, "itemFile"))
    .body("§b" + localizedItemName(p, id) + "\n§7ID: §f" + id + "\n\n§8" + codexText(p, "noRecipe"));
  form.button("§8← 返回任务详情");
  showCodexForm(p, form, () => openCodexQuest(p, q, chapter, page));
}
function openCodexRecipe(p, output, recipeIndex, parentOutput, q, chapter, page) {
  const recipes = RECIPE_BOOK[output] || [];
  if (!recipes.length) {
    const form = new ActionFormData().title("✦ " + codexText(p, "recipeArchive"))
      .body("§b" + localizedItemName(p, output) + "\n§7" + codexText(p, "noRecipe"));
    form.button("§8" + codexText(p, "back"));
    showCodexForm(p, form, () => {
      if (parentOutput) openCodexRecipe(p, parentOutput, 0, null, q, chapter, page);
      else if (q) openCodexQuest(p, q, chapter, page);
      else openCodex(p);
    });
    return;
  }
  const recipe = recipes[recipeIndex] || recipes[0];
  const form = new ActionFormData()
    .title("✦ " + codexText(p, "recipeArchive") + " / " + localizedItemName(p, output).toUpperCase())
    .body("§b" + codexText(p, "recipeArchive") + "  §8· §f" + localizedItemName(p, output) +
      "\n§7" + codexText(p, "outputCount") + "：§f" + recipe.count +
      "\n\n§f" + recipeGridSize(recipe.pattern) + "×" + recipeGridSize(recipe.pattern) + " " + codexText(p, "craftingGrid") + "（" + codexText(p, "letterKey") + "）\n" + recipeGrid(recipe.pattern) +
      "\n\n§8" + codexText(p, "recipeHint"));
  const ingredients = Object.keys(recipe.key);
  for (const symbol of ingredients) {
    const id = recipe.key[symbol];
    addItemButton(form, "§b" + symbol + " §8→ §f" + localizedItemName(p, id), id);
  }
  if (recipes.length > 1) {
    form.button("§e" + codexText(p, "nextRecipe") + "  §7(" + (recipeIndex + 1) + "/" + recipes.length + ")");
  }
  form.button("§8← 返回");
  showCodexForm(p, form, (selection) => {
    if (selection < ingredients.length) {
      const ingredientId = recipe.key[ingredients[selection]];
      openCodexRecipe(p, ingredientId, 0, output, q, chapter, page);
      return;
    }
    let nav = selection - ingredients.length;
    if (recipes.length > 1) {
      if (nav === 0) { openCodexRecipe(p, output, (recipeIndex + 1) % recipes.length, parentOutput, q, chapter, page); return; }
      nav--;
    }
    if (parentOutput) openCodexRecipe(p, parentOutput, 0, null, q, chapter, page);
    else if (q) openCodexQuest(p, q, chapter, page);
    else openCodex(p);
  });
}
// Poll the stable Player.inputInfo API instead of subscribing to the
// pre-release WorldAfterEvents.playerButtonInput signal. Missing input support
// is isolated per player and can never interrupt Quest Book initialization.
system.runInterval(() => {
  for (const player of world.getPlayers()) {
    try {
      const input = player.inputInfo;
      if (!input || typeof input.getButtonState !== "function") continue;
      const pressed = input.getButtonState(InputButton.Sneak) === ButtonState.Pressed;
      const wasDown = player.getDynamicProperty("sc:hud_sneak_was_down") === true;
      if (pressed && !wasDown) {
        const tick = system.currentTick;
        const previous = num(player, "sc:hud_sneak_tap_tick") - 1;
        if (previous >= 0 && tick >= previous && tick - previous <= 10) {
          player.setDynamicProperty("sc:hud_sneak_tap_tick", 0);
          const expanded = player.getDynamicProperty("sc:hud_expanded") === true;
          player.setDynamicProperty("sc:hud_expanded", !expanded);
          player.onScreenDisplay.setActionBar(questHudText(player));
        } else {
          player.setDynamicProperty("sc:hud_sneak_tap_tick", tick + 1);
        }
      }
      if (pressed !== wasDown) player.setDynamicProperty("sc:hud_sneak_was_down", pressed);
    } catch (error) {}
  }
}, 1);

// Refresh each player's own ActionBar so their HUD reflects personal unlocks
// and progress. The Resource Pack positions this ActionBar panel on the left.
system.runInterval(() => {
  for (const player of world.getPlayers()) {
    try {
      scan(player, false);
      player.onScreenDisplay.setActionBar(questHudText(player));
    } catch (error) {}
  }
}, 20);

// Deliver one physical Quest Book to every player and open it 2 seconds
// after their first spawn with this release. The v2 marker also makes players
// upgrading from 0.9.1-alpha receive this one-time automatic opening.
world.afterEvents.playerSpawn.subscribe((ev) => {
  const player = ev.player;
  system.runTimeout(() => {
    try { ensureQuestBookWithRetry(player); } catch (error) {}
  }, 1);
  system.runTimeout(() => {
    try {
      scan(player, false);
      if (player.getDynamicProperty("sc:codex_auto_opened_v2") === true) return;
      openCodex(player);
      player.setDynamicProperty("sc:codex_auto_opened_v2", true);
      player.sendMessage("§b✦ Stellar Circuit §fYou received a Quest Book. It opens automatically after 2 seconds; use the item to reopen it.");
    } catch (error) {
      try { player.sendMessage("§cQuest Book could not open automatically. Use the Quest Book item as a fallback."); } catch (e) {}
    }
  }, 40);
});

// Stable Quest Book entry point: /scriptevent sc:questbook open
// Unlike beforeEvents.chatSend, scriptEventReceive is not a preview-only chat API.
system.afterEvents.scriptEventReceive.subscribe((ev) => {
  if (ev.id !== "sc:questbook") return;
  const player = ev.initiator || ev.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;
  const action = String(ev.message || "open").trim().toLowerCase();
  if (action !== "" && action !== "open") return;
  system.run(() => {
    try {
      scan(player, false);
      openCodex(player);
    } catch (error) {
      try { player.sendMessage("§cStellar Circuit Quest Book could not open: " + error); } catch (e) {}
    }
  });
});

world.afterEvents.itemUse.subscribe((ev) => {
  const p = ev.source;
  if (!p || p.typeId !== "minecraft:player") return;
  const id = ev.itemStack && ev.itemStack.typeId;
  if (id === "sc:rune_forging_template") system.runTimeout(() => openRuneTemplate(p), 1);
  if (id === "sc:quest_codex") {
    scan(p, false);
    openCodex(p);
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
      addNum(p, "sc:w:" + id, 1);
      p.onScreenDisplay.setActionBar("§bWand hit");
      scan(p, true);
    } else p.onScreenDisplay.setActionBar("§7Wand missed");
  }
});

world.afterEvents.itemCompleteUse.subscribe((ev) => {
  const p = ev.source;
  const id = ev.itemStack && ev.itemStack.typeId;
  if (!p || p.typeId !== "minecraft:player" || !id) return;
  if (id === "sc:aether_apple") {
    p.addEffect("night_vision", 900, { amplifier: 0, showParticles: false });
    p.addEffect("regeneration", 120, { amplifier: 0, showParticles: true });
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
    p.addEffect(rationEffects[id][0], rationEffects[id][1], { amplifier: 0, showParticles: false });
  }
  if (id.startsWith("sc:")) {
    addNum(p, "sc:e:" + id, 1);
    scan(p, true);
  }
});

world.afterEvents.entityDie.subscribe((ev) => {
  const dead=ev.deadEntity;
  if(dead) {
    try {
      if(dead.hasTag("sc_astral_ruin_guard")) {
        const left=Math.max(0,Number(world.getDynamicProperty("sc:astral_ruin_combat_left")||0)-1);
        world.setDynamicProperty("sc:astral_ruin_combat_left",left);
        if(left===0) {
          world.setDynamicProperty("sc:astral_ruin_combat_done",true); openAstralGate(1);
          for(const p of world.getPlayers()) if(p.dimension.id===ASTRAL_DIMENSION_ID) p.sendMessage("§a✦ 守卫已全部击败，下一间遗迹室开放！");
        }
      }
    } catch(e) {}
  }
  const src=ev.damageSource&&ev.damageSource.damagingEntity;
  if(!src||src.typeId!=="minecraft:player"||!dead||!dead.typeId||!dead.typeId.startsWith("sc:")) return;
  addNum(src,"sc:k:"+dead.typeId,1); addNum(src,"sc:k:any",1);
  try { const eq=src.getComponent("minecraft:equippable"),held=eq&&eq.getEquipment(EquipmentSlot.Mainhand),rune=held&&held.getDynamicProperty("sc:rune"); if(rune==="sc:rune_stellar"||rune==="sc:rune_void") addNum(src,"sc:rune_kills",1); } catch(e) {}
  scan(src,true);
});

world.afterEvents.playerPlaceBlock.subscribe((ev) => {
  const id = ev.block && ev.block.typeId;
  const p = ev.player;
  if (!p || !id || !id.startsWith("sc:")) return;
  addNum(p, "sc:p:" + id, 1);
  scan(p, true);
});

const CHARMS = {
  "sc:pulse_charm": ["speed", 0],
  "sc:ward_charm": ["resistance", 0],
  "sc:haste_charm": ["haste", 0],
  "sc:glow_charm": ["night_vision", 0],
  "sc:leap_charm": ["jump_boost", 1],
  "sc:feast_charm": ["saturation", 0],
};

system.runInterval(() => {
  for (const p of world.getPlayers()) {
    if(p.dimension.id==="sc:astral_realm"&&Math.abs(p.location.x-42)<=10&&Math.abs(p.location.z)<=10&&p.location.y>=80&&p.location.y<=98&&p.getDynamicProperty("sc:archive_found")!==true){
      p.setDynamicProperty("sc:archive_found",true);addNum(p,"sc:astral_region:archive",1);scan(p,true);
      p.sendMessage("§d✧ 发现星辉档案遗迹：三层结构中藏有符文强化材料与星辉核心线索。");
    }
    scan(p, true);
    const eq = p.getComponent("minecraft:equippable");
    const feet = eq && eq.getEquipment(EquipmentSlot.Feet);
    if (feet && (feet.typeId === "sc:hover_boots" || feet.typeId === "sc:orbit_boots")) {
      p.addEffect("slow_falling", 40, { amplifier: 0, showParticles: false });
    }
    if (feet && feet.typeId === "sc:hover_boots") {
      p.addEffect("speed", 40, { amplifier: 0, showParticles: false });
    }
    const counts = inventoryCounts(p);
    try { applyEquippedRuneEffects(p, eq); } catch (e) {}
    for (const id of Object.keys(CHARMS)) {
      if (counts[id]) p.addEffect(CHARMS[id][0], 40, { amplifier: CHARMS[id][1], showParticles: false });
    }
  }
}, 40);


// ── Astral Realm: custom void dimension, portal travel, and themed regions ──
const ASTRAL_DIMENSION_ID = "sc:astral_realm";
function setAstralBlock(dimension,x,y,z,typeId) {
  try { const block=dimension.getBlock({x:Math.floor(x),y:Math.floor(y),z:Math.floor(z)}); if(block) block.setType(typeId); } catch(e) {}
}
function buildAstralIsland(dimension,cx,cz,baseY,radius,topBlock,sideBlock) {
  const radii=[Math.max(3,radius-8),Math.max(4,radius-5),Math.max(5,radius-2),radius,radius];
  for(let layer=0;layer<radii.length;layer++) {
    const r=radii[layer];
    for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++) if(dx*dx+dz*dz<=r*r) {
      setAstralBlock(dimension,cx+dx,baseY+layer,cz+dz,layer===4?topBlock:layer===3?sideBlock:"minecraft:end_stone");
    }
  }
}
function buildAstralRoom(dimension,cx,cz,index) {
  for(let dx=-5;dx<=5;dx++) for(let dz=-5;dz<=5;dz++) {
    setAstralBlock(dimension,cx+dx,80,cz+dz,"sc:orbit_bricks");
    if(Math.abs(dx)!==5&&Math.abs(dz)!==5) continue;
    for(let dy=1;dy<=5;dy++) {
      const doorway=Math.abs(dx)===5&&dz>=-1&&dz<=1&&dy<=3;
      if(doorway&&dx===-5&&index===0) continue;
      setAstralBlock(dimension,cx+dx,80+dy,cz+dz,doorway?"sc:void_grate":dy===5?"sc:prism_bricks":"sc:orbit_bricks");
    }
  }
}
function openAstralGate(index) {
  const centers=[-24,-8,8,24];
  if(index<0||index>=3) return;
  const dim=world.getDimension(ASTRAL_DIMENSION_ID);
  for(const x of [centers[index]+5,centers[index+1]-5]) for(let z=29;z<=31;z++) for(let y=81;y<=83;y++) setAstralBlock(dim,x,y,z,"minecraft:air");
}
function buildAstralDungeon(dimension) {
  for(let x=-34;x<=34;x++) for(let z=22;z<=38;z++) {
    setAstralBlock(dimension,x,78,z,"minecraft:end_stone");
    setAstralBlock(dimension,x,79,z,"sc:orbit_block");
  }
  for(let step=0;step<=30;step++) {
    const t=step/30,x=Math.round(-29*t),z=Math.round(10+12*t);
    for(let w=-1;w<=1;w++) setAstralBlock(dimension,x,80,z+w,"sc:star_tile");
  }
  for(let z=22;z<=29;z++) for(let w=-1;w<=1;w++) setAstralBlock(dimension,-29+w,80,z,"sc:star_tile");
  const centers=[-24,-8,8,24];
  centers.forEach((cx,index)=>buildAstralRoom(dimension,cx,30,index));
  for(let i=0;i<3;i++) {
    const left=centers[i]+5,right=centers[i+1]-5;
    for(let x=left+1;x<right;x++) for(let z=29;z<=31;z++) setAstralBlock(dimension,x,80,z,"sc:star_tile");
    for(let x=left+1;x<right;x++) for(const z of [28,32]) for(let y=81;y<=83;y++) setAstralBlock(dimension,x,y,z,"sc:orbit_bricks");
  }
  setAstralBlock(dimension,-24,81,27,"sc:memory_lattice");
  setAstralBlock(dimension,-24,81,30,"sc:echo_stone");
  setAstralBlock(dimension,-24,81,33,"sc:ward_stone");
  setAstralBlock(dimension,8,81,27,"sc:echo_stone");
  setAstralBlock(dimension,8,81,30,"sc:memory_lattice");
  setAstralBlock(dimension,8,81,33,"sc:ward_stone");
  setAstralBlock(dimension,24,81,30,"minecraft:chest");
  try {
    const chest=dimension.getBlock({x:24,y:81,z:30}), inv=chest&&chest.getComponent("minecraft:inventory"), c=inv&&inv.container;
    if(c) for(const [id,n] of [["sc:relic_core",2],["sc:relic_high",4],["sc:orbit_gem",8],["sc:comet_chip",4]]) c.addItem(new ItemStack(id,n));
  } catch(e) {}
  if(world.getDynamicProperty("sc:astral_ruin_puzzle_done")===true) openAstralGate(0);
  if(world.getDynamicProperty("sc:astral_ruin_combat_done")===true) openAstralGate(1);
  if(world.getDynamicProperty("sc:astral_ruin_explore_done")===true) openAstralGate(2);
}
function buildAstralArchive(dimension) {
  for(let x=14;x<=34;x++)for(let w=-1;w<=1;w++)setAstralBlock(dimension,x,80,w,"sc:star_tile");
  const cx=42,cz=0;
  for(let floor=0;floor<3;floor++){
    const y=80+floor*5;
    for(let dx=-8;dx<=8;dx++)for(let dz=-8;dz<=8;dz++){
      setAstralBlock(dimension,cx+dx,y,cz+dz,Math.abs(dx)===8||Math.abs(dz)===8?"sc:orbit_bricks":"sc:prism_block");
      if(Math.abs(dx)===8||Math.abs(dz)===8)for(let dy=1;dy<=4;dy++)setAstralBlock(dimension,cx+dx,y+dy,cz+dz,"sc:orbit_bricks");
    }
    for(const [dx,dz] of [[-7,-7],[-7,7],[7,-7],[7,7]])for(let dy=1;dy<=4;dy++)setAstralBlock(dimension,cx+dx,y+dy,cz+dz,"sc:helix_pillar");
    setAstralBlock(dimension,cx+3,y+1,cz+3,"minecraft:chest");
    try{
      const chest=dimension.getBlock({x:cx+3,y:y+1,z:cz+3}),inv=chest&&chest.getComponent("minecraft:inventory"),container=inv&&inv.container;
      const loot=floor===0?[["sc:relic_mid",4],["sc:rune_ink",4],["sc:prism_gem",2]]:floor===1?[["sc:relic_high",3],["sc:relic_core",1],["sc:titan_gem",1]]:[["sc:relic_core",2],["sc:star_thread",4],["sc:comet_chip",4]];
      if(container)for(const [id,n] of loot)container.addItem(new ItemStack(id,n));
    }catch(e){}
    if(floor<2)for(let step=0;step<5;step++)setAstralBlock(dimension,cx+6-step,y+1+step,cz+6-step,"minecraft:stone_bricks");
  }
  for(let y=81;y<=94;y++)setAstralBlock(dimension,cx,y,cz,"sc:helix_pillar");
  for(let y=81;y<=83;y++)for(let z=-1;z<=1;z++)setAstralBlock(dimension,cx-8,y,cz+z,"minecraft:air");
  try{dimension.spawnEntity("sc:node_guardian",{x:cx-3+0.5,y:91,z:cz+0.5});}catch(e){}
}
let astralBuildPromise;
async function ensureAstralRealmBuilt() {
  const dimension=world.getDimension(ASTRAL_DIMENSION_ID), manager=world.tickingAreaManager, areaId="sc:astral_realm_setup";
  if(!manager.hasTickingArea(areaId)) {
    try { await manager.createTickingArea(areaId,{dimension,from:{x:-56,y:72,z:-56},to:{x:56,y:96,z:56}}); }
    catch(error) { if(!manager.hasTickingArea(areaId)) throw error; }
  }
  try {
    if(world.getDynamicProperty("sc:astral_realm_built")!==true) {
      if(!astralBuildPromise) astralBuildPromise=(async()=>{
        buildAstralIsland(dimension,0,0,76,14,"sc:orbit_block","sc:prism_block");
        buildAstralIsland(dimension,36,-25,76,8,"sc:dust_bricks","sc:dust_block");
        buildAstralIsland(dimension,-36,-25,76,8,"sc:prism_bricks","sc:lumen_block");
        buildAstralIsland(dimension,0,-42,76,8,"sc:orbit_bricks","sc:void_grate");
        for(const [x,z,id] of [[36,-25,"sc:dust_ore"],[34,-27,"sc:dust_ore"],[-36,-25,"sc:prism_ore"],[-34,-27,"sc:prism_ore"],[0,-42,"sc:orbit_ore"],[2,-40,"sc:orbit_ore"],[-2,-40,"sc:orbit_ore"],[3,-42,"sc:orbit_ore"],[-3,-42,"sc:orbit_ore"],[0,-44,"sc:orbit_ore"],[2,-44,"sc:orbit_ore"],[-2,-44,"sc:orbit_ore"]]) setAstralBlock(dimension,x,80,z,id);
        for(let y=81;y<=85;y++) { setAstralBlock(dimension,36,y,-25,"sc:helix_pillar"); setAstralBlock(dimension,-36,y,-25,"sc:helix_pillar"); }
        setAstralBlock(dimension,0,81,0,"sc:signal_pylon");
        for(const [dx,dz] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) setAstralBlock(dimension,dx,81,dz,"sc:star_tile");
        buildAstralDungeon(dimension);
        for(const [id,x,z] of [["sc:void_moth",36,-25],["sc:void_moth",-36,-25],["sc:void_moth",38,-25],["sc:aurora_sprite",0,-42],["sc:aurora_sprite",34,-27]]) {
          try { dimension.spawnEntity(id,{x:x+0.5,y:81,z:z+0.5}); } catch(e) {}
        }
        world.setDynamicProperty("sc:astral_realm_built",true);
      })();
      await astralBuildPromise;
    }
    if(world.getDynamicProperty("sc:astral_archive_built")!==true){buildAstralArchive(dimension);world.setDynamicProperty("sc:astral_archive_built",true);}
    return areaId;
  } catch(error) {
    astralBuildPromise=undefined;
    try { manager.removeTickingArea(areaId); } catch(e) {}
    throw error;
  }
}
function hasAstralPortalFrame(dimension,location) {
  return [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]].every(([dx,dz])=>{
    try { const b=dimension.getBlock({x:location.x+dx,y:location.y,z:location.z+dz}); return b&&b.typeId==="sc:star_tile"; } catch(e) { return false; }
  });
}
async function handleAstralPylon(player,blockLocation) {
  if(player.dimension.id===ASTRAL_DIMENSION_ID) {
    const x=player.getDynamicProperty("sc:astral_return_x"),y=player.getDynamicProperty("sc:astral_return_y"),z=player.getDynamicProperty("sc:astral_return_z");
    player.teleport({x:typeof x==="number"?x:0.5,y:typeof y==="number"?y+1:80,z:typeof z==="number"?z:0.5},{dimension:world.getDimension("minecraft:overworld")});
    player.sendMessage("§b✦ 已返回主世界。"); return;
  }
  if(player.dimension.id!=="minecraft:overworld") return;
  if(!hasAstralPortalFrame(player.dimension,blockLocation)) {
    player.sendMessage("§7星辉传送门尚未成形：请以 8 块星辰砖围绕信号塔，组成 3×3 框架。"); return;
  }
  const costs=[["sc:beacon_seed",1],["sc:charged_cell",4],["sc:broken_relay",1],["sc:orbit_map",1]];
  if(world.getDynamicProperty("sc:astral_gateway_active")!==true) {
    if(!costs.every(([id,n])=>countItemInInventory(player,id)>=n)) {
      player.sendMessage("§c启动材料不足：信标种子 ×1、充能电池 ×4、损坏的继电器 ×1、轨道地图 ×1。"); return;
    }
    for(const [id,n] of costs) if(!takeInventoryItem(player,id,n)) return;
    world.setDynamicProperty("sc:astral_gateway_active",true);
    player.sendMessage("§b✦ 星辉传送门已启动！");
  }
  player.setDynamicProperty("sc:astral_return_x",player.location.x);
  player.setDynamicProperty("sc:astral_return_y",player.location.y);
  player.setDynamicProperty("sc:astral_return_z",player.location.z);
  let areaId;
  try {
    areaId=await ensureAstralRealmBuilt();
    player.teleport({x:0.5,y:82,z:0.5},{dimension:world.getDimension(ASTRAL_DIMENSION_ID)});
    player.setDynamicProperty("sc:astral_gateway_activated",1);
    system.runTimeout(()=>{ try { world.tickingAreaManager.removeTickingArea(areaId); } catch(e) {} },40);
    player.sendMessage("§d✧ 欢迎来到星辉异界。探索三处浮空区域，并寻找遗迹入口。");
    addNum(player,"sc:astral_visits",1); scan(player,true);
  } catch(error) {
    if(areaId) { try { world.tickingAreaManager.removeTickingArea(areaId); } catch(e) {} }
    player.sendMessage("§c星辉异界加载失败：" + error);
  }
}
function handleAstralRuinPuzzle(player,block) {
  if(!block||player.dimension.id!==ASTRAL_DIMENSION_ID) return;
  const pos=block.location;
  if(pos.x===-24&&pos.y===81&&[27,30,33].includes(pos.z)&&world.getDynamicProperty("sc:astral_ruin_puzzle_done")!==true) {
    const sequence=["sc:memory_lattice","sc:echo_stone","sc:ward_stone"],index=[27,30,33].indexOf(pos.z);
    const expected=Number(player.getDynamicProperty("sc:astral_ruin_puzzle_step")||0);
    if(block.typeId!==sequence[index]) return;
    if(expected!==index) { player.setDynamicProperty("sc:astral_ruin_puzzle_step",0); player.sendMessage("§c符文序列错误，重新尝试：记忆 → 回声 → 守护。"); return; }
    const next=expected+1; player.setDynamicProperty("sc:astral_ruin_puzzle_step",next);
    if(next===3) { world.setDynamicProperty("sc:astral_ruin_puzzle_done",true); openAstralGate(0); player.sendMessage("§a✦ 第一扇遗迹门已开启！"); }
    else player.sendMessage("§b符文共鸣 " + next + "/3");
    return;
  }
  if(pos.x===8&&pos.y===81&&[27,30,33].includes(pos.z)&&world.getDynamicProperty("sc:astral_ruin_explore_done")!==true) {
    const bit=1<<[27,30,33].indexOf(pos.z),mask=Number(world.getDynamicProperty("sc:astral_ruin_explore_mask")||0)|bit;
    world.setDynamicProperty("sc:astral_ruin_explore_mask",mask);
    player.sendMessage("§d记忆节点已激活 " + [1,2,3].filter((v,i)=>(mask&(1<<i))!==0).length + "/3");
    if(mask===7) { world.setDynamicProperty("sc:astral_ruin_explore_done",true); openAstralGate(2); player.sendMessage("§a✦ 探索机关全部激活，最终宝库已开放！"); }
  }
}
world.afterEvents.playerInteractWithBlock.subscribe((ev)=>{
  const player=ev.player,block=ev.block;
  if(!player||!block) return;
  if(block.typeId==="sc:archaeology_site") {
    const location={x:block.location.x,y:block.location.y,z:block.location.z};
    block.setType("minecraft:air");
    awardArchaeologyArtifact(player,location);
    return;
  }
  if(block.typeId==="sc:signal_pylon") system.runTimeout(()=>handleAstralPylon(player,block.location),1);
  if(player.dimension.id===ASTRAL_DIMENSION_ID) system.runTimeout(()=>handleAstralRuinPuzzle(player,block),1);
});
system.runInterval(()=>{
  let dimension; try { dimension=world.getDimension(ASTRAL_DIMENSION_ID); } catch(e) { return; }
  for(const player of world.getPlayers()) {
    if(player.dimension.id!==ASTRAL_DIMENSION_ID) continue;
    const x=player.location.x,z=player.location.z;
    const regions=[{id:"dust",cx:36,cz:-25},{id:"prism",cx:-36,cz:-25},{id:"orbit",cx:0,cz:-42}];
    for(const region of regions) {
      const key="sc:astral_region_seen:"+region.id;
      if(player.getDynamicProperty(key)!==true&&Math.abs(x-region.cx)<=8&&Math.abs(z-region.cz)<=8&&player.location.y>70) {
        player.setDynamicProperty(key,true); addNum(player,"sc:astral_region:"+region.id,1);
        player.sendMessage("§d✧ 已探索星界区域："+region.id.toUpperCase()); scan(player,true);
      }
    }
    if(x>-13&&x<-3&&z>25&&z<35&&world.getDynamicProperty("sc:astral_ruin_combat_started")!==true) {
      world.setDynamicProperty("sc:astral_ruin_combat_started",true);
      const mobs=[["sc:rune_stalker",-9,29],["sc:coil_serpent",-7,31],["sc:node_guardian",-8,30]];
      let spawned=0;
      for(const [id,mx,mz] of mobs) { try { const mob=dimension.spawnEntity(id,{x:mx+0.5,y:81,z:mz+0.5}); mob.addTag("sc_astral_ruin_guard"); spawned++; } catch(e) {} }
      world.setDynamicProperty("sc:astral_ruin_combat_left",spawned);
      if(spawned===0) { world.setDynamicProperty("sc:astral_ruin_combat_done",true); openAstralGate(1); }
      else player.sendMessage("§c遗迹守卫苏醒了！击败所有守卫才能继续前进。");
    }
  }
},10);

// ── Procedural surface, underground, and sky ruins ─────────────────────────
function canPlaceGrandRuin(dimension,x,z) {
  const natural=new Set(["minecraft:grass_block","minecraft:dirt","minecraft:coarse_dirt","minecraft:podzol","minecraft:stone","minecraft:deepslate","minecraft:sand","minecraft:red_sand","minecraft:gravel","minecraft:terracotta"]);
  for(const [dx,dz] of [[-12,-5],[-12,0],[-12,5],[0,-5],[0,0],[0,5],[12,-5],[12,0],[12,5]]) {
    try {
      const top=dimension.getTopmostBlock({x:x+dx,z:z+dz});
      if(!top||!natural.has(top.typeId))return false;
    } catch(e) { return false; }
  }
  return true;
}
function buildGrandRuin(player,x,z,y) {
  const dim=player.dimension;
  for(let room=0;room<3;room++){
    const cx=x+(room-1)*12,cz=z;
    for(let dx=-5;dx<=5;dx++)for(let dz=-5;dz<=5;dz++){
      setRuinBlock(dim,cx+dx,y,cz+dz,(Math.abs(dx)===5||Math.abs(dz)===5)&&Math.random()<0.4?"minecraft:mossy_stone_bricks":"minecraft:stone_bricks");
      for(let dy=1;dy<=5;dy++){
        const edge=Math.abs(dx)===5||Math.abs(dz)===5;
        if(edge&&!(dx===-5&&dz>=-1&&dz<=1&&room>0)&&!(dx===5&&dz>=-1&&dz<=1&&room<2))setRuinBlock(dim,cx+dx,y+dy,cz+dz,dy===5?"minecraft:cracked_stone_bricks":"minecraft:stone_bricks");
      }
    }
    for(const [dx,dz] of [[-4,-4],[-4,4],[4,-4],[4,4]])for(let dy=1;dy<=5;dy++)setRuinBlock(dim,cx+dx,y+dy,cz+dz,"sc:orbit_bricks");
    setRuinBlock(dim,cx,y+1,cz,"minecraft:chest");
    try{
      const chest=dim.getBlock({x:cx,y:y+1,z:cz}),inv=chest&&chest.getComponent("minecraft:inventory"),container=inv&&inv.container;
      const loot=room===0?[["sc:relic_low",8],["sc:rune_ink",2],["minecraft:gold_ingot",12]]:room===1?[["sc:relic_mid",4],["sc:relic_high",1],["sc:prism_gem",2]]:[["sc:relic_high",2],["sc:relic_core",1],["sc:star_thread",2]];
      if(container)for(const [id,n] of loot)container.addItem(new ItemStack(id,n));
    }catch(e){}
  }
  for(let dx=-6;dx<=6;dx++)for(let dz=-1;dz<=1;dz++)setRuinBlock(dim,x+dx,y,z+dz,"minecraft:stone_bricks");
  try{dim.spawnEntity("sc:node_guardian",{x:x+0.5,y:y+1,z:z+3.5});dim.spawnEntity("sc:forge_sentinel",{x:x+12.5,y:y+1,z:z+3.5});}catch(e){}
}
function setRuinBlock(dimension, x, y, z, typeId) {
  try {
    const block = dimension.getBlock({ x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) });
    if (block) block.setType(typeId);
  } catch (e) {}
}
function canPlaceArchaeologyRuin(dimension,x,z) {
  const natural=new Set(["minecraft:grass_block","minecraft:dirt","minecraft:coarse_dirt","minecraft:podzol","minecraft:stone","minecraft:deepslate","minecraft:sand","minecraft:red_sand","minecraft:gravel","minecraft:terracotta"]);
  let minY=Infinity,maxY=-Infinity;
  for(let dx=-6;dx<=6;dx++)for(let dz=-6;dz<=6;dz++){
    try{
      const top=dimension.getTopmostBlock({x:x+dx,z:z+dz});
      if(!top||!natural.has(top.typeId))return false;
      minY=Math.min(minY,top.location.y);maxY=Math.max(maxY,top.location.y);
    }catch(e){return false;}
  }
  return maxY-minY<=1;
}
function buildArchaeologyRuin(player,x,z,y) {
  const dim=player.dimension;
  for(let dx=-5;dx<=5;dx++)for(let dz=-5;dz<=5;dz++)for(let dy=1;dy<=5;dy++)setRuinBlock(dim,x+dx,y+dy,z+dz,"minecraft:air");
  for(let dx=-6;dx<=6;dx++)for(let dz=-6;dz<=6;dz++){
    const edge=Math.abs(dx)===6||Math.abs(dz)===6;
    setRuinBlock(dim,x+dx,y,z+dz,edge?"sc:echo_stone":"minecraft:stone_bricks");
    if(edge)for(let dy=1;dy<=4;dy++)setRuinBlock(dim,x+dx,y+dy,z+dz,dy===4?"minecraft:cracked_stone_bricks":"minecraft:stone_bricks");
  }
  for(const [dx,dz] of [[-5,-5],[-5,5],[5,-5],[5,5]])for(let dy=1;dy<=5;dy++)setRuinBlock(dim,x+dx,y+dy,z+dz,"sc:memory_lattice");
  const sites=[[-3,-3],[0,-3],[3,-3],[-3,3],[0,3],[3,3]];
  for(const [dx,dz] of sites)setRuinBlock(dim,x+dx,y+1,z+dz,"sc:archaeology_site");
  setRuinBlock(dim,x,y+1,z,"minecraft:chest");
  try{
    const chest=dim.getBlock({x,y:y+1,z}),inv=chest&&chest.getComponent("minecraft:inventory"),container=inv&&inv.container;
    if(container)for(const [id,n] of [["sc:relic_low",8],["sc:relic_mid",3],["sc:rune_ink",2],["sc:star_thread",1]])container.addItem(new ItemStack(id,n));
  }catch(e){}
}
function buildRuin(player, kind, x, z, y) {
  const dim = player.dimension;
  const stone = kind === "sky" ? "minecraft:calcite" : "minecraft:stone_bricks";
  const cracked = "minecraft:cracked_stone_bricks";
  if (kind !== "surface") {
    for (let dx=-3; dx<=3; dx++) for (let dz=-3; dz<=3; dz++) for (let dy=1; dy<=4; dy++) {
      setRuinBlock(dim,x+dx,y+dy,z+dz,"minecraft:air");
    }
  }
  const moss = "minecraft:mossy_stone_bricks";
  for (let dx = -4; dx <= 4; dx++) {
    for (let dz = -4; dz <= 4; dz++) {
      const edge = Math.abs(dx) === 4 || Math.abs(dz) === 4;
      setRuinBlock(dim, x + dx, y, z + dz, edge && Math.random() < 0.35 ? moss : stone);
      if (edge && Math.random() > 0.28) {
        for (let dy = 1; dy <= (Math.random() > 0.55 ? 3 : 2); dy++) {
          setRuinBlock(dim, x + dx, y + dy, z + dz, Math.random() > 0.72 ? cracked : stone);
        }
      }
    }
  }
  for (const [dx,dz] of [[-3,-3],[-3,3],[3,-3],[3,3]]) {
    for (let dy = 1; dy <= (kind === "sky" ? 5 : 4); dy++) setRuinBlock(dim,x+dx,y+dy,z+dz,dy===4?cracked:stone);
  }
  setRuinBlock(dim, x, y + 1, z, "minecraft:chest");
  const loot = kind === "sky"
    ? [["minecraft:diamond",4+Math.floor(Math.random()*9)],["sc:relic_high",1],["minecraft:emerald",12+Math.floor(Math.random()*25)]]
    : kind === "underground"
      ? [["sc:relic_mid",2+Math.floor(Math.random()*4)],["minecraft:gold_ingot",12+Math.floor(Math.random()*25)],["minecraft:diamond",2+Math.floor(Math.random()*5)]]
      : [["sc:relic_low",4+Math.floor(Math.random()*8)],["minecraft:iron_ingot",16+Math.floor(Math.random()*33)],["minecraft:emerald",4+Math.floor(Math.random()*13)]];
  let chestContainer;
  try {
    const chest = dim.getBlock({x,y:y+1,z});
    const inventory = chest && chest.getComponent("minecraft:inventory");
    chestContainer = inventory && inventory.container;
  } catch (e) {}
  for (const [id,amount] of loot) {
    try {
      const stack = new ItemStack(id,amount);
      const leftover = chestContainer ? chestContainer.addItem(stack) : stack;
      if (leftover) dim.spawnItem(leftover, {x:x+0.5,y:y+1.25,z:z+0.5});
    } catch (e) {}
  }
  return kind;
}
function tryGenerateRuin(player) {
  if (player.dimension.id !== "minecraft:overworld") return;
  if (Math.random() > 0.10) return;
  const angle = Math.random() * Math.PI * 2;
  const distance = 18 + Math.floor(Math.random() * 19);
  const x = Math.floor(player.location.x + Math.cos(angle) * distance);
  const z = Math.floor(player.location.z + Math.sin(angle) * distance);
  const kinds = ["surface","underground","sky","grand","archaeology"];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];
  try {
    if (kind === "archaeology") {
      const top=player.dimension.getTopmostBlock({x,z});
      if(!top||top.typeId==="minecraft:water"||top.typeId==="minecraft:lava"||!canPlaceArchaeologyRuin(player.dimension,x,z))return;
      buildArchaeologyRuin(player,x,z,top.location.y+1);
      addNum(player,"sc:archaeology_ruins_found",1);
      player.sendMessage("§b✧ 发现了一座古代考古遗迹！坐标：§f"+x+", "+z);
      scan(player,true);
      return;
    } else if (kind === "grand") {
      const top = player.dimension.getTopmostBlock({x,z});
      if (!top || top.typeId === "minecraft:water" || top.typeId === "minecraft:lava" || !canPlaceGrandRuin(player.dimension,x,z)) return;
      buildGrandRuin(player,x,z,top.location.y+1);
      addNum(player,"sc:grand_ruins_found",1);
      player.sendMessage("§d✧ 发现了一座大型多房间遗迹！坐标：§f"+x+", "+z);
      return;
    } else if (kind === "surface") {
      const top = player.dimension.getTopmostBlock({x,z});
      if (!top || top.typeId === "minecraft:water" || top.typeId === "minecraft:lava") return;
      buildRuin(player,kind,x,z,top.location.y+1);
    } else if (kind === "underground") {
      const y = Math.max(-48, Math.min(35, Math.floor(player.location.y)-22));
      buildRuin(player,kind,x,z,y);
    } else {
      const y = Math.min(190, Math.max(112, Math.floor(player.location.y)+55));
      buildRuin(player,kind,x,z,y);
    }
    const names = {surface:"地面遗迹",underground:"地下遗迹",sky:"天空遗迹"};
    player.sendMessage("§d✧ 远处发现了一处" + names[kind] + "！坐标：§f" + x + ", " + z);
  } catch (e) {}
}
system.runInterval(() => {
  for (const player of world.getPlayers()) {
    try {
      const next = num(player,"sc:ruin_next");
      if (system.currentTick < next) continue;
      player.setDynamicProperty("sc:ruin_next", system.currentTick + 1200);
      tryGenerateRuin(player);
    } catch (e) {}
  }
}, 1200);

// ── Archaeology and travelling archaeologists ──────────────────────────────
const ARTIFACTS = [
  {id:"sc:artifact_sun_disc",weight:24},
  {id:"sc:artifact_orbit_chart",weight:20},
  {id:"sc:artifact_memory_shard",weight:20},
  {id:"sc:artifact_prism_seal",weight:16},
  {id:"sc:artifact_void_crown",weight:10},
  {id:"sc:artifact_stellar_compass",weight:10}
];
function awardArchaeologyArtifact(player,location) {
  const total=ARTIFACTS.reduce((n,a)=>n+a.weight,0);
  let roll=Math.random()*total,chosen=ARTIFACTS[ARTIFACTS.length-1];
  for(const artifact of ARTIFACTS){roll-=artifact.weight;if(roll<=0){chosen=artifact;break;}}
  giveInventoryItem(player,chosen.id,1);
  addNum(player,"sc:artifact_found:"+chosen.id,1);
  addNum(player,"sc:archaeology_excavated",1);
  const locale=playerLocale(player);
  player.onScreenDisplay.setActionBar("§d✧ "+(locale==="zh_TW"?"發現古代文物：":locale.startsWith("zh")?"发现古代文物：":locale.startsWith("ja")?"古代遺物を発見：":"Ancient artifact found: ")+localizedItemName(player,chosen.id));
  player.playSound("random.orb");
  scan(player,true);
}
const ARCHAEOLOGY_RELICS = {
  "sc:relic_low": { label: "低级文物", color: "§7", chance: 0.008 },
  "sc:relic_mid": { label: "中级文物", color: "§b", chance: 0.0015 },
  "sc:relic_high": { label: "高级文物", color: "§d", chance: 0.00025 },
  "sc:relic_core": { label: "文物核心", color: "§6", chance: 0 }
};
const ARCHAEOLOGIST_TAG = "sc_archaeologist";
const ARCHAEOLOGIST_TYPES = {
  ore: {
    tag: "sc_archaeologist_ore",
    name: "§6矿脉考古师",
    description: "§7专门研究古代矿业与金属矿脉，只收集矿物类文物。",
    trades: [
      { tier:"sc:relic_low", output:"minecraft:raw_iron", amount:10, label:"10 个粗铁" },
      { tier:"sc:relic_low", output:"minecraft:raw_copper", amount:16, label:"16 个粗铜" },
      { tier:"sc:relic_mid", output:"minecraft:raw_gold", amount:16, label:"16 个粗金" },
      { tier:"sc:relic_mid", output:"minecraft:diamond", amount:2, label:"2 颗钻石" },
      { tier:"sc:relic_high", output:"minecraft:ancient_debris", amount:2, label:"2 个远古残骸" },
      { tier:"sc:relic_high", output:"minecraft:netherite_scrap", amount:3, label:"3 个下界合金碎片" }
    ]
  },
  crystal: {
    tag: "sc_archaeologist_crystal",
    name: "§b晶体考古师",
    description: "§7研究古代晶体与能量矿物，偏爱闪亮的矿物收藏。",
    trades: [
      { tier:"sc:relic_low", output:"minecraft:lapis_lazuli", amount:12, label:"12 个青金石" },
      { tier:"sc:relic_low", output:"minecraft:redstone", amount:16, label:"16 个红石粉" },
      { tier:"sc:relic_mid", output:"minecraft:amethyst_shard", amount:20, label:"20 个紫水晶碎片" },
      { tier:"sc:relic_mid", output:"minecraft:prismarine_crystals", amount:12, label:"12 个海晶砂粒" },
      { tier:"sc:relic_high", output:"minecraft:diamond", amount:4, label:"4 颗钻石" },
      { tier:"sc:relic_high", output:"minecraft:echo_shard", amount:2, label:"2 个回响碎片" }
    ]
  },
  relic: {
    tag: "sc_archaeologist_relic",
    name: "§d遗物鉴定师",
    description: "§7专门鉴定古代遗物，愿意用稀有收藏品交换文物。",
    trades: [
      { tier:"sc:relic_low", output:"minecraft:emerald", amount:4, label:"4 颗绿宝石" },
      { tier:"sc:relic_low", output:"minecraft:gold_ingot", amount:6, label:"6 个金锭" },
      { tier:"sc:relic_mid", output:"minecraft:enchanted_golden_apple", amount:1, label:"1 个附魔金苹果" },
      { tier:"sc:relic_mid", output:"minecraft:heart_of_the_sea", amount:1, label:"1 个海洋之心" },
      { tier:"sc:relic_high", output:"minecraft:totem_of_undying", amount:1, label:"1 个不死图腾" },
      { tier:"sc:relic_high", output:"minecraft:nether_star", amount:1, label:"1 个下界之星" }
    ]
  },
  astral: {
    tag: "sc_archaeologist_astral",
    name: "§d星界考古师",
    description: "§7研究星辉异界与古代轨道文明，只接受已登记的独特文物。",
    trades: [
      { tier:"sc:artifact_sun_disc", output:"sc:star_thread", amount:2, label:"2 根星辰丝线" },
      { tier:"sc:artifact_orbit_chart", output:"sc:orbit_map", amount:1, label:"1 张轨道地图" },
      { tier:"sc:artifact_memory_shard", output:"sc:echo_bell", amount:1, label:"1 个回声铃" },
      { tier:"sc:artifact_prism_seal", output:"sc:prism_gem", amount:4, label:"4 颗棱镜宝石" },
      { tier:"sc:artifact_void_crown", output:"sc:relic_core", amount:1, label:"1 个文物核心" },
      { tier:"sc:artifact_stellar_compass", output:"sc:comet_chip", amount:4, label:"4 个彗星芯片" }
    ]
  },
  deep: {
    tag: "sc_archaeologist_deep",
    name: "§5深层探勘师",
    description: "§7常年探索地下深处，专门交换深层矿物与危险区域的战利品。",
    trades: [
      { tier:"sc:relic_low", output:"minecraft:raw_copper", amount:20, label:"20 个粗铜" },
      { tier:"sc:relic_low", output:"minecraft:coal", amount:24, label:"24 个煤炭" },
      { tier:"sc:relic_mid", output:"minecraft:raw_iron", amount:24, label:"24 个粗铁" },
      { tier:"sc:relic_mid", output:"minecraft:glowstone_dust", amount:16, label:"16 个荧石粉" },
      { tier:"sc:relic_high", output:"minecraft:ancient_debris", amount:1, label:"1 个远古残骸" },
      { tier:"sc:relic_high", output:"minecraft:shulker_shell", amount:2, label:"2 个潜影壳" }
    ]
  }
};
function openArtifactCatalog(player) {
  const locale=playerLocale(player),zh=locale.startsWith("zh"),zhTW=locale==="zh_TW",ja=locale.startsWith("ja");
  const names={};
  for(const artifact of ARTIFACTS)names[artifact.id]=localizedItemName(player,artifact.id);
  const count=ARTIFACTS.filter(a=>num(player,"sc:artifact_found:"+a.id)>0).length;
  const title=zh?(zhTW?"✦ 古代文物圖鑑":"✦ 古代文物图鉴"):ja?"✦ 古代遺物図鑑":"✦ Ancient Artifact Catalog";
  const intro=zh?(zhTW?"在隨機考古遺跡中挖掘發掘點，發現並永久登記文物。文物可交給星界考古師兌換稀有材料。":"在随机考古遗迹中挖掘发掘点，发现并永久登记文物。文物可交给星界考古师兑换稀有材料。"):ja?"ランダム考古遺跡の発掘地点を掘り、遺物を発見して登録します。星界の考古学者と希少素材を交換できます。":"Excavate sites in Archaeological Ruins to discover and permanently register artifacts. Trade them with Astral Archaeologists for rare materials.";
  const form=new ActionFormData().title(title)
    .body((zh?(zhTW?"已登錄：":"已登记："):ja?"登録済み：":"Registered: ")+count+" / "+ARTIFACTS.length+"\n"+progressBar(count,ARTIFACTS.length,12)+"\n\n"+intro);
  for(const artifact of ARTIFACTS){
    const found=num(player,"sc:artifact_found:"+artifact.id)>0;
    form.button((found?"§a✓ ":"§8? ")+names[artifact.id]+"\n"+(found?(zh?(zhTW?"已登錄":"已登记"):ja?"登録済み":"Registered"):(zh?(zhTW?"尚未發現":"尚未发现"):ja?"未発見":"Not discovered")));
  }
  form.button("§8"+(zh?(zhTW?"返回任務書":"返回任务书"):ja?"クエストブックへ戻る":"Back to Quest Book"));
  showCodexForm(player,form,selection=>{
    if(selection<ARTIFACTS.length){
      const artifact=ARTIFACTS[selection];
      player.sendMessage((num(player,"sc:artifact_found:"+artifact.id)>0?"§a✓ ":"§8? ")+names[artifact.id]);
      openArtifactCatalog(player);
      return;
    }
    openCodex(player);
  });
}
function openRelicCoreExchange(player) {
  const count = countItemInInventory(player, "sc:relic_core");
  const form = new ActionFormData()
    .title(codexText(player, "relicTitle"))
    .body(codexText(player, "relicBody").replace("{count}", String(count)));
  form.button(count > 0 ? "§6" + codexText(player, "relicSubmit") : "§8" + codexText(player, "relicMissing"));
  form.button("§8返回任务书");
  showCodexForm(player, form, (selection) => {
    if (selection !== 0) { openCodex(player); return; }
    if (!takeInventoryItem(player, "sc:relic_core", 1)) {
      player.sendMessage("§c" + codexText(player, "relicMissing"));
      openRelicCoreExchange(player);
      return;
    }
    const roll = Math.random();
    let tier, rewards;
    const lang = playerLocale(player);
    const tierNames = lang.startsWith("ja") ? ["§6伝説","§dエピック","§bレア","§aコモン"] :
      lang.startsWith("zh") ? ["§6传说","§d史诗","§b稀有","§a普通"] : ["§6Legendary","§dEpic","§bRare","§aCommon"];
    if (roll < 0.01) {
      tier = tierNames[0];
      rewards = [["minecraft:nether_star",1],["minecraft:totem_of_undying",2],["minecraft:netherite_scrap",16],["sc:relic_high",8]];
    } else if (roll < 0.08) {
      tier = tierNames[1];
      rewards = [["minecraft:diamond",24],["minecraft:emerald",48],["minecraft:ancient_debris",6],["sc:relic_high",3]];
    } else if (roll < 0.30) {
      tier = tierNames[2];
      rewards = [["minecraft:diamond",12],["minecraft:gold_ingot",48],["minecraft:iron_ingot",64],["sc:relic_mid",8]];
    } else {
      tier = tierNames[3];
      rewards = [["minecraft:iron_ingot",64],["minecraft:gold_ingot",32],["minecraft:redstone",64],["minecraft:lapis_lazuli",64],["sc:relic_low",16]];
    }
    for (const [id, amount] of rewards) giveInventoryItem(player, id, amount);
    player.sendMessage("§6" + codexText(player, "relicWon") + tier + " §f奖励包。");
    openRelicCoreExchange(player);
  });
}
function archaeologistType(entity) {
  for (const key of Object.keys(ARCHAEOLOGIST_TYPES)) {
    if (entity.hasTag(ARCHAEOLOGIST_TYPES[key].tag)) return ARCHAEOLOGIST_TYPES[key];
  }
  return ARCHAEOLOGIST_TYPES.ore;
}
function countItemInInventory(player, typeId) {
  return inventorySnapshot(player).counts[typeId] || 0;
}
function takeInventoryItem(player, typeId, amount) {
  const snapshot = inventorySnapshot(player);
  return takeFromInventorySnapshot(snapshot, typeId, amount) === amount;
}
function giveInventoryItem(player, typeId, amount) {
  const inventory = player.getComponent("minecraft:inventory");
  const container = inventory && inventory.container;
  if (!container) {
    player.dimension.spawnItem(new ItemStack(typeId, amount), player.location);
    return;
  }
  const leftover = container.addItem(new ItemStack(typeId, amount));
  if (leftover) player.dimension.spawnItem(leftover, player.location);
}
const RUNE_UI_TEXT = {
  en:{altarTitle:"✦ Rune Altar",upgrade:"Upgrade rune",altarBody:"Forge one of five runes from tier materials. Each rune is a unique, non-stackable item.",templateTitle:"✦ Rune Forging Template",templateBody:"Choose an equipped item to inscribe or upgrade its rune (levels I–III).",chooseBody:"Choose one compatible rune. The template is reusable.",close:"Close",cancel:"Cancel",mainhand:"Main hand",head:"Helmet",chest:"Chestplate",legs:"Leggings",feet:"Boots",missing:"Not enough materials for this rune.",crafted:"Forged ",applied:"Rune applied: ",slotEmpty:"That slot is empty or already has a rune.",effects:{
    "sc:rune_stellar":"Main hand: Strength I; hits briefly weaken enemies.",
    "sc:rune_ward":"Armor: Resistance I while worn.",
    "sc:rune_swift":"Boots: Speed I and Jump Boost I.",
    "sc:rune_insight":"Helmet: Night Vision; pickaxe: Haste I.",
    "sc:rune_void":"Boots: Slow Falling and Jump Boost II; hits slow enemies."
  }},
  zh:{altarTitle:"✦ 符文祭坛",upgrade:"强化符文",altarBody:"使用各阶材料锻造五种符文。符文为不可堆叠的独立物品。",templateTitle:"✦ 符文锻造模板",templateBody:"选择已装备物品进行符文镶嵌或强化。每件装备仅能镶嵌一种符文，最高 III 级。",chooseBody:"选择一种兼容的符文。锻造模板可以重复使用。",close:"关闭",cancel:"取消",mainhand:"主手武器",head:"头盔",chest:"胸甲",legs:"护腿",feet:"靴子",missing:"该符文的锻造材料不足。",crafted:"已锻造：",applied:"符文镶嵌成功：",slotEmpty:"该装备栏为空，或装备已经镶嵌符文。",effects:{
    "sc:rune_stellar":"主手：力量 I；命中时短暂削弱敌人。",
    "sc:rune_ward":"盔甲：穿戴时获得抗性 I。",
    "sc:rune_swift":"靴子：速度 I 与跳跃提升 I。",
    "sc:rune_insight":"头盔：夜视；手持镐：急迫 I。",
    "sc:rune_void":"靴子：缓降与跳跃提升 II；命中时使敌人缓慢。"
  }},
  "zh-TW":{altarTitle:"✦ 符文祭壇",upgrade:"強化符文",altarBody:"使用各階材料鍛造五種符文。符文為不可堆疊的獨立物品。",templateTitle:"✦ 符文鍛造模板",templateBody:"選擇已裝備物品進行符文鑲嵌或強化。每件裝備僅能鑲嵌一種符文，最高 III 級。",chooseBody:"選擇一種相容的符文。鍛造模板可以重複使用。",close:"關閉",cancel:"取消",mainhand:"主手武器",head:"頭盔",chest:"胸甲",legs:"護腿",feet:"靴子",missing:"該符文的鍛造材料不足。",crafted:"已鍛造：",applied:"符文鑲嵌成功：",slotEmpty:"該裝備欄為空，或裝備已經鑲嵌符文。",effects:{
    "sc:rune_stellar":"主手：力量 I；命中時短暫削弱敵人。",
    "sc:rune_ward":"盔甲：穿戴時獲得抗性 I。",
    "sc:rune_swift":"靴子：速度 I 與跳躍提升 I。",
    "sc:rune_insight":"頭盔：夜視；手持鎬：急迫 I。",
    "sc:rune_void":"靴子：緩降與跳躍提升 II；命中時使敵人緩慢。"
  }},
  ja:{altarTitle:"✦ ルーン祭壇",upgrade:"ルーン強化",altarBody:"素材を使って5種類のルーンを鍛造します。ルーンはスタック不可のアイテムです。",templateTitle:"✦ ルーン鍛造テンプレート",templateBody:"装備を選び、ルーンの付与または強化を行います。各装備に付与できるルーンは1つで、最大IIIレベルです。",chooseBody:"互換性のあるルーンを選択してください。テンプレートは再利用できます。",close:"閉じる",cancel:"キャンセル",mainhand:"メインハンド",head:"ヘルメット",chest:"チェストプレート",legs:"レギンス",feet:"ブーツ",missing:"このルーンの鍛造素材が足りません。",crafted:"鍛造完了：",applied:"ルーンを付与しました：",slotEmpty:"装備スロットが空か、すでにルーンが付与されています。",effects:{
    "sc:rune_stellar":"メインハンド：攻撃力上昇 I。命中時に敵を弱体化。",
    "sc:rune_ward":"防具：装備中、耐性 I。",
    "sc:rune_swift":"ブーツ：移動速度上昇 I と跳躍力上昇 I。",
    "sc:rune_insight":"ヘルメット：暗視。ツルハシ：採掘速度上昇 I。",
    "sc:rune_void":"ブーツ：低速落下と跳躍力上昇 II。命中時に敵を鈍化。"
  }}
};
function runeUi(player,key) {
  const locale=playerLocale(player),lang=locale==="zh_TW"?"zh-TW":locale.split("_")[0];
  return (RUNE_UI_TEXT[lang]||RUNE_UI_TEXT.en)[key]||RUNE_UI_TEXT.en[key]||key;
}
function runeEffectText(player,id) {
  const locale=playerLocale(player),lang=locale==="zh_TW"?"zh-TW":locale.split("_")[0];
  const table=RUNE_UI_TEXT[lang]||RUNE_UI_TEXT.en;
  return table.effects[id]||RUNE_UI_TEXT.en.effects[id]||"";
}
const RUNE_RECIPES = [
  { id:"sc:rune_stellar", label:"§6Stellar Rune", desc:"§7Main hand: Strength I; hits weaken enemies briefly.", cost:[["sc:titan_gem",1],["sc:rune_ink",2],["sc:star_thread",1]] },
  { id:"sc:rune_ward", label:"§bWard Rune", desc:"§7Armor: Resistance I while worn.", cost:[["sc:lumen_gem",1],["sc:rune_ink",1],["sc:ward_stone",1]] },
  { id:"sc:rune_swift", label:"§aSwift Rune", desc:"§7Boots: Speed I and Jump Boost I.", cost:[["sc:circuit_gem",1],["sc:rune_ink",1],["sc:star_thread",1]] },
  { id:"sc:rune_insight", label:"§dInsight Rune", desc:"§7Helmet: Night Vision; pickaxe: Haste I.", cost:[["sc:prism_gem",1],["sc:rune_ink",1],["minecraft:amethyst_shard",2]] },
  { id:"sc:rune_void", label:"§5Void Rune", desc:"§7Boots: Slow Falling and Jump Boost; hits apply Slowness.", cost:[["sc:orbit_gem",1],["sc:rune_ink",2],["sc:null_flask",1]] }
];
function openRuneAltar(player) {
  const locale = playerLocale(player);
  const arcaneText = (en,zh,tw,ja) => locale==="zh_TW" ? tw : locale.startsWith("zh") ? zh : locale.startsWith("ja") ? ja : en;
  const form = new ActionFormData().title(runeUi(player,"altarTitle")).body("§7"+runeUi(player,"altarBody")+"\n\n§d✧ "+arcaneText("Arcane research and crafting","奥术研究与制作","奧術研究與製作","秘術の研究と製作"));
  const arcaneCrafts = [
    {id:"sc:arcane_essence",amount:4,label:arcaneText("Distill 4 Arcane Essence","提炼 4 个奥术精华","提煉 4 個奧術精華","秘術の精髄を4個精製"),cost:[["sc:prism_gem",1],["sc:rune_ink",2],["minecraft:amethyst_shard",2]]},
    {id:"sc:arcane_tome",amount:1,label:arcaneText("Bind an Arcane Tome","制作奥术魔法书","製作奧術魔法書","秘術の魔導書を作成"),cost:[["minecraft:book",1],["sc:arcane_essence",2],["sc:rune_ink",1]]},
    {id:"sc:arcane_altar",amount:1,label:arcaneText("Forge an Arcane Altar","锻造奥术祭坛","鍛造奧術祭壇","秘術の祭壇を鍛造"),cost:[["sc:arcane_essence",4],["sc:prism_gem",4],["sc:star_thread",2],["sc:rune_ink",4]]}
  ];
  for (const recipe of RUNE_RECIPES) {
    const ready = recipe.cost.every(([id,n]) => countItemInInventory(player,id) >= n);
    const costText = recipe.cost.map(([id,n]) => localizedItemName(player,id) + " ×" + n).join("  ·  ");
    form.button((ready ? "§a" : "§8") + localizedItemName(player,recipe.id) + "\n" + runeEffectText(player,recipe.id) + "\n§7" + costText);
  }
  for (const recipe of arcaneCrafts) {
    const ready = recipe.cost.every(([id,n]) => countItemInInventory(player,id) >= n);
    const costText = recipe.cost.map(([id,n]) => localizedItemName(player,id) + " ×" + n).join("  ·  ");
    form.button((ready ? "§d✧ " : "§8◇ ") + recipe.label + "\n§7" + costText);
  }
  form.button("§8"+runeUi(player,"close"));
  showCodexForm(player, form, (selection) => {
    if (selection >= RUNE_RECIPES.length && selection < RUNE_RECIPES.length + arcaneCrafts.length) {
      const craft = arcaneCrafts[selection-RUNE_RECIPES.length];
      if (!craft.cost.every(([id,n]) => countItemInInventory(player,id) >= n)) {
        player.sendMessage("§c"+arcaneText("Arcane crafting materials are missing.","奥术制作材料不足。","奧術製作材料不足。","秘術の製作素材が足りません。"));
        openRuneAltar(player);
        return;
      }
      for (const [id,n] of craft.cost) if (!takeInventoryItem(player,id,n)) return;
      giveInventoryItem(player,craft.id,craft.amount);
      player.playSound("random.levelup");
      player.sendMessage("§d✧ "+craft.label+arcaneText(" complete.","完成。","完成。","完了。"));
      scan(player,true);
      openRuneAltar(player);
      return;
    }
    const recipe = RUNE_RECIPES[selection];
    if (!recipe) return;
    if (!recipe.cost.every(([id,n]) => countItemInInventory(player,id) >= n)) {
      player.sendMessage("§c"+runeUi(player,"missing"));
      openRuneAltar(player);
      return;
    }
    for (const [id,n] of recipe.cost) if (!takeInventoryItem(player,id,n)) return;
    giveInventoryItem(player, recipe.id, 1);
    player.playSound("random.levelup");
    player.sendMessage("§b✦ "+runeUi(player,"crafted")+localizedItemName(player,recipe.id));
    scan(player,true);
    openRuneAltar(player);
  });
}
const RUNE_SLOTS = [
  { slot:EquipmentSlot.Mainhand, key:"mainhand" },
  { slot:EquipmentSlot.Head, key:"head" },
  { slot:EquipmentSlot.Chest, key:"chest" },
  { slot:EquipmentSlot.Legs, key:"legs" },
  { slot:EquipmentSlot.Feet, key:"feet" }
];
function runeCompatible(runeId, slot, item) {
  if (!item) return false;
  if (runeId === "sc:rune_stellar") return slot === EquipmentSlot.Mainhand && (item.typeId.includes("sword") || item.typeId.includes("axe") || item.typeId.includes("wand") || item.typeId.includes("arcane_focus") || item.typeId === "minecraft:trident" || item.typeId.includes("bow"));
  if (runeId === "sc:rune_ward") return [EquipmentSlot.Head,EquipmentSlot.Chest,EquipmentSlot.Legs,EquipmentSlot.Feet].includes(slot);
  if (runeId === "sc:rune_swift" || runeId === "sc:rune_void") return slot === EquipmentSlot.Feet;
  if (runeId === "sc:rune_insight") return slot === EquipmentSlot.Head || (slot === EquipmentSlot.Mainhand && item.typeId.includes("pickaxe"));
  return false;
}
function openRuneTemplate(player) {
  const eq = player.getComponent("minecraft:equippable");
  if (!eq) return;
  const available = RUNE_SLOTS.filter((entry) => {
    const item = eq.getEquipment(entry.slot);
    if (!item) return false;
    const rune = item.getDynamicProperty("sc:rune");
    const level = Number(item.getDynamicProperty("sc:rune_level") || 1);
    if (rune) return level < 3;
    return RUNE_RECIPES.some((r) => countItemInInventory(player,r.id) > 0 && runeCompatible(r.id,entry.slot,item));
  });
  const form = new ActionFormData().title(runeUi(player,"templateTitle")).body("§7"+runeUi(player,"templateBody"));
  for (const entry of available) {
    const item = eq.getEquipment(entry.slot), rune = item.getDynamicProperty("sc:rune");
    const level = Number(item.getDynamicProperty("sc:rune_level") || 1);
    form.button((rune ? "§b✦ " + runeUi(player,"upgrade") + " " + level + "→" + (level+1) : "§f" + runeUi(player,entry.key)) + "\n§7" + localizedItemName(player,item.typeId));
  }
  form.button("§8"+runeUi(player,"close"));
  showCodexForm(player, form, (selection) => {
    const entry = available[selection];
    if (!entry) return;
    const item = eq.getEquipment(entry.slot);
    if (item && item.getDynamicProperty("sc:rune")) openRuneUpgrade(player,entry.slot);
    else openRuneChoice(player, entry.slot);
  });
}
function runeUpgradeCost(rune,nextLevel) {
  const focus={"sc:rune_stellar":"sc:titan_gem","sc:rune_ward":"sc:lumen_gem","sc:rune_swift":"sc:circuit_gem","sc:rune_insight":"sc:prism_gem","sc:rune_void":"sc:orbit_gem"}[rune];
  return nextLevel===2?[[focus,1],["sc:rune_ink",2],["sc:relic_high",1]]:[[focus,2],["sc:rune_ink",4],["sc:relic_core",1],["sc:star_thread",1]];
}
function openRuneUpgrade(player,slot) {
  const eq=player.getComponent("minecraft:equippable"),item=eq&&eq.getEquipment(slot);
  if(!item)return;
  const rune=item.getDynamicProperty("sc:rune"),level=Math.max(1,Math.min(3,Number(item.getDynamicProperty("sc:rune_level")||1)));
  if(!rune||level>=3){player.sendMessage("§e该装备没有可强化的符文，或已经达到 III 级。");return;}
  const next=level+1,cost=runeUpgradeCost(rune,next),ready=cost.every(([id,n])=>countItemInInventory(player,id)>=n);
  const lines=cost.map(([id,n])=>(countItemInInventory(player,id)>=n?"§a✓ ":"§c✗ ")+localizedItemName(player,id)+" ×"+n).join("\n");
  const zh=playerLocale(player).startsWith("zh");
  const form=new ActionFormData().title(zh?"✦ 符文强化":"✦ Rune Upgrade").body((zh?"当前等级：":"Current level: ")+level+" → "+next+"\n\n"+lines);
  form.button(ready?"§b✦ "+(zh?"强化至 ":"Upgrade to ")+next:"§8"+(zh?"材料不足":"Missing materials"));
  form.button("§8"+runeUi(player,"cancel"));
  showCodexForm(player,form,(selection)=>{
    if(selection!==0||!ready)return;
    const current=eq.getEquipment(slot);
    if(!current||current.getDynamicProperty("sc:rune")!==rune||Number(current.getDynamicProperty("sc:rune_level")||1)!==level)return;
    if(!cost.every(([id,n])=>countItemInInventory(player,id)>=n))return;
    for(const [id,n] of cost)if(!takeInventoryItem(player,id,n))return;
    current.setDynamicProperty("sc:rune_level",next);
    current.setLore(["§b✦ "+localizedItemName(player,rune)+" "+["","I","II","III"][next],"§7Stellar Circuit Rune"]);
    if(!eq.setEquipment(slot,current))throw new Error("Could not update rune equipment slot");
    addNum(player,"sc:rune_upgrades",1);player.playSound("random.anvil_use");
    player.sendMessage("§a✦ "+(zh?"符文已强化至 ":"Rune upgraded to ")+["","I","II","III"][next]);
    scan(player,true);
  });
}
function openRuneChoice(player, slot) {
  const eq = player.getComponent("minecraft:equippable");
  if (!eq) return;
  const target = eq.getEquipment(slot);
  if (!target || target.getDynamicProperty("sc:rune")) {
    player.sendMessage("§c"+runeUi(player,"slotEmpty"));
    return;
  }
  const choices = RUNE_RECIPES.filter((r) => countItemInInventory(player,r.id) > 0 && runeCompatible(r.id,slot,target));
  const form = new ActionFormData().title(runeUi(player,"templateTitle")).body("§7"+runeUi(player,"chooseBody"));
  for (const rune of choices) form.button(localizedItemName(player,rune.id) + "\n" + runeEffectText(player,rune.id));
  form.button("§8"+runeUi(player,"cancel"));
  showCodexForm(player, form, (selection) => {
    const rune = choices[selection];
    if (!rune) return;
    const current = eq.getEquipment(slot);
    if (!current || current.getDynamicProperty("sc:rune") || countItemInInventory(player,rune.id) < 1) return;
    try {
      current.setDynamicProperty("sc:rune", rune.id);
      current.setDynamicProperty("sc:rune_level", 1);
      current.setLore(["§b✦ " + localizedItemName(player,rune.id) + " I", "§7Stellar Circuit Rune"]);
      if (!eq.setEquipment(slot,current)) throw new Error("Could not update equipment slot");
      if (!takeInventoryItem(player,rune.id,1)) return;
      player.playSound("random.anvil_use");
      player.sendMessage("§a"+runeUi(player,"applied") + localizedItemName(player,rune.id) + " → " + localizedItemName(player,current.typeId));
      addNum(player,"sc:runes_applied",1);
      scan(player,true);
    } catch (error) {
      player.sendMessage("§c符文镶嵌失败：" + error);
    }
  });
}
function applyEquippedRuneEffects(player, eq) {
  const main=eq.getEquipment(EquipmentSlot.Mainhand),head=eq.getEquipment(EquipmentSlot.Head),chest=eq.getEquipment(EquipmentSlot.Chest),legs=eq.getEquipment(EquipmentSlot.Legs),feet=eq.getEquipment(EquipmentSlot.Feet);
  const rune=item=>item&&item.getDynamicProperty("sc:rune"),level=item=>Math.max(1,Math.min(3,Number(item&&item.getDynamicProperty("sc:rune_level")||1)));
  if(rune(main)==="sc:rune_stellar")player.addEffect("strength",40,{amplifier:level(main)-1,showParticles:false});
  const ward=[head,chest,legs,feet].find(item=>rune(item)==="sc:rune_ward");
  if(ward)player.addEffect("resistance",40,{amplifier:Math.min(1,level(ward)-1),showParticles:false});
  if(rune(feet)==="sc:rune_swift"){player.addEffect("speed",40,{amplifier:level(feet)-1,showParticles:false});player.addEffect("jump_boost",40,{amplifier:Math.min(2,level(feet)-1),showParticles:false});}
  if(rune(head)==="sc:rune_insight")player.addEffect("night_vision",240,{amplifier:0,showParticles:false});
  if(rune(main)==="sc:rune_insight"&&main.typeId.includes("pickaxe"))player.addEffect("haste",40,{amplifier:Math.min(1,level(main)-1),showParticles:false});
  if(rune(feet)==="sc:rune_void"){player.addEffect("slow_falling",40,{amplifier:0,showParticles:false});player.addEffect("jump_boost",40,{amplifier:Math.min(2,level(feet)),showParticles:false});}
}
world.afterEvents.entityHurt.subscribe((ev) => {
  const attacker=ev.damageSource&&ev.damageSource.damagingEntity, target=ev.hurtEntity;
  if(!attacker||attacker.typeId!=="minecraft:player"||!target||!target.isValid) return;
  try {
    const eq=attacker.getComponent("minecraft:equippable"), held=eq&&eq.getEquipment(EquipmentSlot.Mainhand);
    const rune=held&&held.getDynamicProperty("sc:rune");
    const level=Math.max(1,Math.min(3,Number(held&&held.getDynamicProperty("sc:rune_level")||1)));
    if(rune==="sc:rune_stellar") target.addEffect("weakness",40,{amplifier:level-1,showParticles:false});
    if(rune==="sc:rune_void") target.addEffect("slowness",40,{amplifier:Math.min(2,level),showParticles:false});
  } catch(e) {}
});

function openStellarForge(player) {
 const req=[["sc:dust_core",1],["sc:shard_core",1],["sc:lumen_core",1],["sc:circuit_core",1],["sc:prism_core",1],["sc:orbit_core",1],["sc:titan_core",1],["sc:relic_core",3],["sc:null_lamp",1],["sc:star_thread",4],["sc:comet_chip",4],["sc:rune_ink",8],["sc:artifact_sun_disc",1],["sc:artifact_orbit_chart",1],["sc:artifact_memory_shard",1],["sc:artifact_prism_seal",1],["sc:artifact_void_crown",1],["sc:artifact_stellar_compass",1]];
 const locale=playerLocale(player),zh=locale.startsWith("zh"),zhTW=locale==="zh_TW",ja=locale.startsWith("ja");
 const label=(cn,tw,jp,en)=>zhTW?tw:zh?cn:ja?jp:en;
 const progressReq=[
  [label("符文强化","符文強化","ルーン強化","Rune upgrades"),"sc:rune_upgrades",15],
  [label("探索星辉档案","探索星輝檔案","星輝アーカイブ探索","Astral Archive explored"),"sc:astral_region:archive",1],
  [label("发现大型遗迹","發現大型遺跡","大遺跡の発見","Grand Ruins discovered"),"sc:grand_ruins_found",1],
  [label("发现考古遗迹","發現考古遺跡","考古遺跡の発見","Archaeological Ruins discovered"),"sc:archaeology_ruins_found",3],
  [label("考古挖掘","考古挖掘","発掘地点の調査","Excavation sites completed"),"sc:archaeology_excavated",6],
  [label("考古师交易","考古學家交易","考古学者との取引","Archaeologist trades"),"sc:archaeologist_trades",10],
  [label("击败遗迹守卫","擊敗遺跡守衛","遺跡の守護者を討伐","Ruin guardians defeated"),"sc:k:sc:node_guardian",3]
 ];
 const lines=req.map(([id,n])=>{const have=countItemInInventory(player,id);return (have>=n?"§a✓ ":"§c✗ ")+localizedItemName(player,id)+" §7"+have+" / "+n;});
 const progressLines=progressReq.map(([name,key,need])=>{const have=num(player,key);return (have>=need?"§a✓ ":"§c✗ ")+name+" §7"+have+" / "+need;});
 const ready=req.every(([id,n])=>countItemInInventory(player,id)>=n)&&progressReq.every(([,key,need])=>num(player,key)>=need);
 const form=new ActionFormData().title("✦ "+localizedItemName(player,"sc:stellar_forge"))
  .body("§bSTELLAR FORGE\n"+label("汇聚七阶核心、符文强化、星界探索与六件古代文物，完成最终锻造。","匯聚七階核心、符文強化、星界探索與六件古代文物，完成最終鍛造。","7つのコア、ルーン強化、星界探索、6つの古代遺物を集め、最終鍛造を完成させます。","Unite the seven tier cores, rune mastery, Astral exploration, and all six ancient artifacts to complete the final forging.")+"\n\n§f"+label("材料需求","材料需求","必要素材","Required materials")+"\n"+lines.join("\n")+"\n\n§f"+label("最终挑战","最終挑戰","最終試練","Final progression")+"\n"+progressLines.join("\n"));
 form.button(ready?"§b✦ "+label("锻造星辉核心","鍛造星輝核心","ステラコアを鍛造","Forge Stellar Core"):"§8"+label("尚未完成最终条件","尚未完成最終條件","最終条件が未達成です","Final requirements incomplete"));
 form.button("§8"+label("关闭","關閉","閉じる","Close"));
 showCodexForm(player,form,selection=>{
  if(selection!==0||!ready)return;
  if(!req.every(([id,n])=>countItemInInventory(player,id)>=n)||!progressReq.every(([,key,need])=>num(player,key)>=need)){openStellarForge(player);return;}
  for(const [id,n] of req)if(!takeInventoryItem(player,id,n))return;
  giveInventoryItem(player,"sc:stellar_core",1);
  addNum(player,"sc:stellar_core_created",1);
  player.playSound("random.levelup");
  player.onScreenDisplay.setTitle("§b✦ STELLAR CORE",{subtitle:"§fThe circuit is complete."});
  scan(player,true);
 });
}
world.afterEvents.playerInteractWithBlock.subscribe(ev=>{if(ev.player&&ev.block&&ev.block.typeId==="sc:stellar_forge")system.runTimeout(()=>openStellarForge(ev.player),1);});
world.afterEvents.playerInteractWithBlock.subscribe((ev) => {
  if (ev.player && ev.block && ev.block.typeId === "sc:rune_altar") system.runTimeout(() => openRuneAltar(ev.player), 1);
});
function openArchaeologistTrades(player, trader) {
  if (!trader || !trader.isValid || !trader.hasTag(ARCHAEOLOGIST_TAG)) return;
  const type = archaeologistType(trader);
  const relicCount = {};
  for (const id of Object.keys(ARCHAEOLOGY_RELICS)) relicCount[id] = countItemInInventory(player, id);
  const form = new ActionFormData()
    .title(type.name)
    .body(type.description + "\n\n§f你的文物库存：\n" +
      "§7低级文物：§f" + relicCount["sc:relic_low"] +
      "\n§b中级文物：§f" + relicCount["sc:relic_mid"] +
      "\n§d高级文物：§f" + relicCount["sc:relic_high"] +
      "\n\n§8这位考古师只提供自己的专属交易。");
  for (const trade of type.trades) {
    const relic = ARCHAEOLOGY_RELICS[trade.tier] || {color:"§d",label:localizedItemName(player,trade.tier)};
    form.button(relic.color + relic.label + " ×1 §8→ §f" + trade.label +
      "\n§7持有：" + countItemInInventory(player,trade.tier));
  }
  form.button("§8离开");
  showCodexForm(player, form, (selection) => {
    const trade = type.trades[selection];
    if (!trade) return;
    if (!takeInventoryItem(player, trade.tier, 1)) {
      player.sendMessage("§c文物数量不足，无法完成这笔交易。");
      openArchaeologistTrades(player, trader);
      return;
    }
    giveInventoryItem(player, trade.output, trade.amount);
    addNum(player,"sc:archaeologist_trades",1);
    scan(player,true);
    player.sendMessage("§a交易完成！§f获得 " + trade.label + "。");
    openArchaeologistTrades(player, trader);
  });
}
function isMiningFindBlock(blockId) {
  if (!blockId) return false;
  if (blockId.endsWith("_ore") || blockId === "minecraft:ancient_debris") return true;
  return [
    "minecraft:stone", "minecraft:deepslate", "minecraft:tuff", "minecraft:granite",
    "minecraft:diorite", "minecraft:andesite", "minecraft:calcite",
    "minecraft:dripstone_block", "minecraft:netherrack", "minecraft:blackstone",
    "minecraft:basalt"
  ].includes(blockId);
}
world.afterEvents.playerBreakBlock.subscribe((ev) => {
  const player = ev.player;
  const broken = ev.brokenBlockPermutation && ev.brokenBlockPermutation.type;
  const blockId = broken && broken.id;
  if (!player) return;
  if(blockId==="sc:archaeology_site") { awardArchaeologyArtifact(player,ev.block&&ev.block.location); return; }
  if (!isMiningFindBlock(blockId)) return;
  const y = ev.block && ev.block.location ? ev.block.location.y : player.location.y;
  const depthMultiplier = y <= 48 ? 1 : 0.45;
  const oreMultiplier = blockId.endsWith("_ore") || blockId === "minecraft:ancient_debris" ? 1.8 : 1;
  const roll = Math.random();
  const highChance = ARCHAEOLOGY_RELICS["sc:relic_high"].chance * depthMultiplier * oreMultiplier;
  const midChance = ARCHAEOLOGY_RELICS["sc:relic_mid"].chance * depthMultiplier * oreMultiplier;
  const lowChance = ARCHAEOLOGY_RELICS["sc:relic_low"].chance * depthMultiplier * oreMultiplier;
  let relic = null;
  if (roll < highChance) relic = "sc:relic_high";
  else if (roll < highChance + midChance) relic = "sc:relic_mid";
  else if (roll < highChance + midChance + lowChance) relic = "sc:relic_low";
  if (!relic) return;
  try {
    player.dimension.spawnItem(new ItemStack(relic, 1), {
      x: player.location.x, y: player.location.y + 0.3, z: player.location.z
    });
    const info = ARCHAEOLOGY_RELICS[relic];
    player.onScreenDisplay.setActionBar(info.color + "✧ 发现了" + info.label + "！");
  } catch (e) {}
});
world.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  const player = ev.player;
  const target = ev.target;
  if (!player || !target || !target.isValid || !target.hasTag(ARCHAEOLOGIST_TAG)) return;
  system.runTimeout(() => openArchaeologistTrades(player, target), 1);
});
// A travelling archaeologist appears more often than the vanilla wandering trader.
// The average roll interval is about ten minutes while a player is in the Overworld.
system.runInterval(() => {
  let overworld;
  try { overworld = world.getDimension("minecraft:overworld"); } catch (e) { return; }
  let existing = [];
  try { existing = overworld.getEntities({ tags: [ARCHAEOLOGIST_TAG] }); } catch (e) {}
  if (existing.length > 0) return;
  const players = world.getPlayers().filter((p) => p.dimension.id === "minecraft:overworld" && p.location.y > 50);
  if (!players.length || Math.random() >= 0.10) return;
  const player = players[Math.floor(Math.random() * players.length)];
  const angle = Math.random() * Math.PI * 2;
  const distance = 18 + Math.floor(Math.random() * 11);
  const x = Math.floor(player.location.x + Math.cos(angle) * distance);
  const z = Math.floor(player.location.z + Math.sin(angle) * distance);
  try {
    const surface = overworld.getTopmostBlock({ x, z });
    if (!surface || surface.typeId === "minecraft:water" || surface.typeId === "minecraft:lava") return;
    const location = { x: x + 0.5, y: surface.location.y + 1, z: z + 0.5 };
    const archaeologist = overworld.spawnEntity("sc:archaeologist", location);
    const typeKeys = Object.keys(ARCHAEOLOGIST_TYPES);
    const typeKey = typeKeys[Math.floor(Math.random() * typeKeys.length)];
    const type = ARCHAEOLOGIST_TYPES[typeKey];
    archaeologist.addTag(ARCHAEOLOGIST_TAG);
    archaeologist.addTag(type.tag);
    archaeologist.nameTag = type.name;
  } catch (e) {}
}, 1200);

// Initialize the integrated Arcane Magic system after the stable core listeners.
initializeArcaneMagic();
