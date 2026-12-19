player.onItemInteracted(QUARTZ, function () {
    player.runChatCommand("/testfor @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}]")
    if (true) {
        player.runChatCommand("/execute as @p run title @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] actionbar §a§lFrostbite Blast")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] run playsound block.ice.break @e[r=5] ~ ~ ~ ")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] run playsound block.ice.ambient @e[r=5] ~ ~ ~ ")
        player.runChatCommand("/effect @e[r=5,tag=!mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] freezing 14 10 false")
        player.runChatCommand("/effect @e[r=5,tag=!mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] weakness 14 1 false")
        player.runChatCommand("/execute as @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] at @s run execute as @e[r=5] at @s run particle minecraft:snowflake_particle ~ ~1 ~")
        player.runChatCommand("/clear @p[tag=mage,hasitem={item=nether_quartz,location=slot.weapon.mainhand}] minecraft:quartz 1")
    }
})
player.onItemInteracted(FEATHER, function () {
    player.runChatCommand("/testfor @p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}]")
    if (true) {
        player.runChatCommand("/execute at @p run title @p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}] actionbar §a§lExpeditous Retreat")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}] run playsound mob.breeze.jump @e[r=10] ~ ~ ~ ")
        player.runChatCommand("/effect @e[r=7,tag!mage,hasitem={item=feather,location=slot.weapon.mainhand}] slowness 3 1 false")
        player.runChatCommand("/effect @p[tag=mage,hasitem={item=feather,locaiton=slot.weapon.mainhand}] speed 15 2 false")
        player.runChatCommand("/effect @p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}] jump_boost 15 1 false")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}] run at @s particle minecraft:white_smoke_particle ~ ~.5 ~ ")
        player.runChatCommand("/clear@p[tag=mage,hasitem={item=feather,location=slot.weapon.mainhand}] minecraft:feather 1")
    }
})
player.onItemInteracted(SPIDER_EYE, function () {
    player.runChatCommand("/testfor @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}]")
    if (true) {
        player.runChatCommand("/execute as @p run title @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] actionbar §a§lAcid Splash")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] run playsound entity.generic.splash @e[r=7] ~ ~ ~ ")
        player.runChatCommand("/execute at @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] run playsound random.fizz @e[r=7] ~ ~ ~ ")
        player.runChatCommand("/effect @e[r=7,tag=!mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] poison 6 3 false")
        player.runChatCommand("/effect @e[r=7,tag=!mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] nausea 6 3 false")
        player.runChatCommand("/execute as @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] at @s run execute as @e[r=7] at @s run particle minecraft:crop_growth_area_emitter ~ ~1 ~")
        player.runChatCommand("/clear @p[tag=mage,hasitem={item=spider_eye,location=slot.weapon.mainhand}] minecraft:spider_eye 1")
    }
})
