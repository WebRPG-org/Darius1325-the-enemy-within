// $PluginCompiler TEW_Combat.js 2

import TEW from "../../_types/tew";
import { ArmorGroup, WeaponGroup, WeaponQuality } from "../../_types/enum";
import {Game_BattlerBase} from "../../base/stats/Game_BattlerBase";
import { MeleeWeapon } from "../../_types/meleeWeapon";
import { RangedWeapon } from "../../_types/rangedWeapon";
import { Critical } from "../../_types/critical";

// $StartCompilation

//-----------------------------------------------------------------------------
// Utilities

// String to boolean conversion
String.prototype.toBoolean = function() {
    const s = String(this);
    switch (s) {
        case 'false':
            return false;
        default:
            return true;
    }
};

Array.prototype.last = function() {
    return this[this.length - 1];
};

Array.prototype.addItemsAt = function(index: number, items: any[]) {
    const copy = this.slice();
    copy.splice(index, 0, ...items);
    return copy;
};

// Retrieve weapon info
TEW.COMBAT.getWeaponQualityEffects = (weapon: MeleeWeapon | RangedWeapon) => {
    let slashLevel: number = 0;
    let attackBonusSL: number = 0;
    let defenceBonusSL: number = 0;
    let bonusAP: number = 0;
    let ignoredAP: number = 0;
    let ignoreMetalArmor = false;
    let effects: Partial<Record<keyof typeof WeaponQuality, boolean>> = {};
    weapon.qualities.forEach(quality => {
        if (quality === WeaponQuality.IMPALE) {
            effects.IMPALE = true;
        } else if (quality === WeaponQuality.DAMAGING) {
            effects.DAMAGING = true;
        } else if (quality === WeaponQuality.UNDAMAGING) {
            effects.UNDAMAGING = true;
        } else if (quality === WeaponQuality.SHIELD_1) {
            bonusAP += 1;
        } else if (quality === WeaponQuality.SHIELD_2) {
            bonusAP += 2;
        } else if (quality === WeaponQuality.SHIELD_3) {
            bonusAP += 3;
        } else if (quality === WeaponQuality.SHIELD_4) {
            bonusAP += 4;
        } else if (quality === WeaponQuality.SHIELD_5) {
            bonusAP += 5;
        } else if (quality === WeaponQuality.DEFENSIVE) {
            defenceBonusSL += 1;
        } else if (quality === WeaponQuality.HACK) {
            ignoredAP += 1;
        } else if (quality === WeaponQuality.PENETRATING) {
            ignoreMetalArmor = true;
            ignoredAP += 1;
        } else if (quality === WeaponQuality.PRECISE) {
            attackBonusSL += 1;
        } else if (quality === WeaponQuality.PUMMEL) {
            effects.PUMMEL = true;
        } else if (quality === WeaponQuality.SLASH_1) {
            slashLevel = 1;
        } else if (quality === WeaponQuality.SLASH_2) {
            slashLevel = 2;
        } else if (quality === WeaponQuality.UNBALANCED) {
            defenceBonusSL -= 1;
        } else if (quality === WeaponQuality.IMPACT) {
            effects.IMPACT = true;
        } else if (quality === WeaponQuality.FAST) {
            attackBonusSL += 1;
        } else if (quality === WeaponQuality.TRIP) {
            effects.TRIP = true;
        } else if (quality === WeaponQuality.ENTANGLE) {
            effects.ENTANGLE = true;
        } else if (quality === WeaponQuality.SLOW) {
            attackBonusSL -= 1;
        } else if (quality === WeaponQuality.WRAP) {
            attackBonusSL += 1;
        } else if (quality === WeaponQuality.IMPRECISE) {
            attackBonusSL -= 1;
        } else if (quality === WeaponQuality.TIRING) {
            effects.TIRING = true;
        } else if (quality === WeaponQuality.TRAP_BLADE) {
            effects.TRAP_BLADE = true;
        } else if (quality === WeaponQuality.DANGEROUS) {
            effects.DANGEROUS = true;
        } else if (quality === WeaponQuality.ACCURATE) {
            attackBonusSL += 1;
        }
    });

    return {
        attackBonusSL,
        defenceBonusSL,
        bonusAP,
        ignoredAP,
        ignoreMetalArmor,
        effects,
        slashLevel
    };
};

// Retrieve armor info // TODO
TEW.COMBAT.getArmorInfos = (armorIds: string[]) => {
    return {
        headModifier : [{
            type : ArmorGroup.PLATE, // CHAINMAIL, PLATE, BREASTPLATE
            modifier : 2
        }, {
            type : ArmorGroup.CHAINMAIL,
            modifier : 2
        }],
        bodyModifier : [{
            type : ArmorGroup.PLATE,
            modifier : 2
        }, {
            type : ArmorGroup.CHAINMAIL,
            modifier : 2
        }],
        armsModifier : [{
            type : ArmorGroup.PLATE,
            modifier : 2
        }, {
            type : ArmorGroup.CHAINMAIL,
            modifier : 2
        }],
        legsModifier : [{
            type : ArmorGroup.PLATE,
            modifier : 2
        }, {
            type : ArmorGroup.CHAINMAIL,
            modifier : 2
        }]
    };
};

// Differentiate between melee and ranged weapons
TEW.COMBAT.isMeleeWeapon = (weapon: MeleeWeapon | RangedWeapon) => {
    return weapon['range'] === undefined;
};

// Get battler's stat value for combat depending on the wielded weapon's group
TEW.COMBAT.getAttackCompOrDefault = (battler: Game_BattlerBase, weaponGroup: WeaponGroup, isMelee: boolean) => {
    const compId = (isMelee ? 'MELEE' : 'RANGED') + '_' + TEW.DATABASE.WEAPONS.GROUP_IDS[weaponGroup];
    if (battler.hasComp(compId)) {
        return {
            compId,
            match: true,
            value: battler.comp(compId)
        };
    } else {
        return {
            compId: 'NONE',
            match: false,
            value: isMelee ? battler.weas : battler.bals
        };
    }
};

// Get battler's stat value for combat depending on the wielded weapon's group
// TODO is Dodge
TEW.COMBAT.getDefenceCompOrDefault = (battler: Game_BattlerBase, weaponGroup: WeaponGroup, isMelee: boolean) => {
    const dodgeValue = battler.comp('DODGE');
    if (!isMelee) {
        return {
            compId: 'DODGE',
            match: true,
            value: dodgeValue
        };
    }
    const meleeCompName = 'MELEE' + '_' + TEW.DATABASE.WEAPONS.GROUP_IDS[weaponGroup];
    const hasMeleeComp = battler.hasComp(meleeCompName);
    const meleeCompValue = hasMeleeComp ? battler.comp(meleeCompName) : battler.weas;
    const maxCompValue = Math.max(meleeCompValue, dodgeValue);
    return {
        compId: maxCompValue === meleeCompValue ? meleeCompName : 'DODGE',
        match: hasMeleeComp,
        value: maxCompValue // TODO opt out if shield
    };
};

// Find the entry of a critical table (TEW_Criticals.ts) matching a roll
TEW.COMBAT.findCritical = (table: Critical[], roll: number): Critical => {
    const entry = table.find(critical => roll >= critical.interval.min && roll <= critical.interval.max);
    if (entry) {
        return entry;
    }
    return roll < table[0].interval.min ? table[0] : table[table.length - 1];
};

// Get weapon data defined in TEW_Weapons.js from its ID
TEW.COMBAT.getWeaponFromId = (weaponId: string) => {
    const meleeWeapon = TEW.DATABASE.WEAPONS.MELEE_SET[weaponId];
    if (meleeWeapon === undefined) {
        const rangedWeapon = TEW.DATABASE.WEAPONS.RANGED_SET[weaponId];
        if (rangedWeapon === undefined) {
            throw new Error(weaponId + ' is not a valid weapon ID');
        }
        return rangedWeapon;
    }
    return meleeWeapon;
};

/**
 * Parry weapons and shields are held in the second hand
 */
TEW.COMBAT.isSecondHandWeapon = (weapon: MeleeWeapon | RangedWeapon): boolean => {
    return weapon.group === WeaponGroup.PARRY
        || weapon.qualities.some((quality: WeaponQuality) =>
            quality === WeaponQuality.SHIELD_1
            || quality === WeaponQuality.SHIELD_2
            || quality === WeaponQuality.SHIELD_3
            || quality === WeaponQuality.SHIELD_4
            || quality === WeaponQuality.SHIELD_5);
};

TEW.COMBAT.getWeaponReloadLevel = (weaponData: RangedWeapon): number => {
    for (let quality of weaponData.qualities) {
        let reloadLevel: number;
        switch (quality) {
            case WeaponQuality.RELOAD_1:
                reloadLevel = 1;
                break;
            case WeaponQuality.RELOAD_2:
                reloadLevel = 2;
                break;
            case WeaponQuality.RELOAD_3:
                reloadLevel = 3;
                break;
            case WeaponQuality.RELOAD_4:
                reloadLevel = 4;
                break;
            case WeaponQuality.RELOAD_5:
                reloadLevel = 5;
                break;
            case WeaponQuality.RELOAD_6:
                reloadLevel = 6;
                break;
            default: reloadLevel = undefined;
        }
        console.log("Qualities: ", weaponData.qualities);
        console.log("Reload: ", reloadLevel);
        if (reloadLevel !== undefined) {
            return reloadLevel;
        }
    }
    console.log("WHAT THE FU- BOOOOOOOM");
    return;
};
