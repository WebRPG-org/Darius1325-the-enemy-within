// ----------------------

// File: enum.ts
// Author: Ersokili, 7evy, Sebibebi67
// Date: 12/04/2025
// Description: This file contains the type definitions for the enums used in the game. It includes the properties and types of each enum, as well as the available enum types and their properties. The file is used to define the enums and their properties in the game.

// ----------------------
// Imports
// ----------------------

export const enum Stat {
    MHP = 'MHP',
    WEAS = 'WEAS',
    BALS = 'BALS',
    STRG = 'STRG',
    TOUG = 'TOUG',
    INIT = 'INIT',
    AGIL = 'AGIL',
    DEXT = 'DEXT',
    INTL = 'INTL',
    FELW = 'FELW',
    WILL = 'WILL',
}
export type StatName = 'MHP' | 'WEAS' | 'BALS' | 'STRG' | 'TOUG' | 'INIT' | 'AGIL' | 'DEXT' | 'INTL' | 'FELW' | 'WILL';

/**
 * Armor types
 */
export const enum ArmorGroup {
    SOFT_KIT,
    BOILED_LEATHER,
    PLATE,
    BREASTPLATE,
    CHAINMAIL, 
    BRIGANDINE
}

/**
 * Armor types for display
 */
export const enum ArmorGroupLabel {
    SOFT_KIT = "Soft Kit", 
    BOILED_LEATHER = "Boiled Leather",
    PLATE = "Plate",
    BREASTPLATE = "Breastplate",
    CHAINMAIL = "Chainmail",
    BRIGANDINE = "Brigandine"
}

/**
 * Availibility of Armor, Weapon or Item
 */
export const enum Availability {
    COMMON,
    RARE,
    EXOTIC,
    SCARCE
}

export const enum BodyLocation {
    ARMS, 
    LEGS,
    HEAD,
    BODY
}

export const enum HitLocation {
    LEFT_ARM, 
    RIGHT_ARM,
    LEFT_LEG,
    RIGHT_LEG,
    HEAD,
    BODY
}

export const enum ArmorQuality {
    PARTIAL,
    REINFORCED,
    IMPENETRABLE,
    OVERCOAT,
    VISOR,
    WEAKPOINTS,
    REQUIRES_KIT
}

export const enum WeaponGroup {
    BASIC,
    CAVALRY,
    FENCING,
    BRAWLING,
    FLAIL,
    PARRY,
    POLE_ARM,
    TWO_HANDED,
    BOW,
    CROSSBOW,
    ENTANGLING,
    SLING,
    THROWING,
    EXPLOSIVES,
    BLACKPOWDER,
    ENGINEERING,
    AMMUNITION
}

export const enum WeaponGroupLabel {
    BASIC = "Basic",
    CAVALRY = "Cavalry",
    FENCING = "Fencing",
    BRAWLING = "Brawling",
    FLAIL = "Flail",
    PARRY = "Parry",
    POLE_ARM = "Pole arm",
    TWO_HANDED = "Two-Handed",
    BOW = "Bow",
    CROSSBOW = "Crossbow",
    ENTANGLING = "Entangling",
    SLING = "Sling",
    THROWING = "Throwing",
    EXPLOSIVES = "Explosives",
    BLACKPOWDER = "Blackpowder",
    ENGINEERING = "Engineering",
    AMMUNITION = "Ammunition"
}

export const enum AmmunitionGroup {
    ARROW,
    BOLT,
    STONE,
    BOMB,
    LIGHT_BLACKPOWDER
}

export const enum AmmunitionGroupLabel {
    ARROW = "Arrow",
    BOLT = "Bolt",
    STONE = "Stone",
    BOMB = "Bomb",
    LIGHT_BLACKPOWDER = "Light Blackpowder"
}

export const enum WeaponQuality {
    HACK = "Hack",
    UNBALANCED = "Unbalanced",
    IMPALE = "Impale",
    PENETRATING = "Penetrating",
    PRECISE = "Precise",
    DAMAGING = "Damaging",
    UNDAMAGING = "Undamaging",
    PUMMEL = "Pummel",
    SLASH_1 = "Slash",
    SLASH_2 = "Slash II",
    SHIELD_1 = "Shield",
    SHIELD_2 = "Shield II",
    SHIELD_3 = "Shield III",
    SHIELD_4 = "Shield IV",
    SHIELD_5 = "Shield V",
    DEFENSIVE = "Defensive",
    IMPACT = "Impact",
    FAST = "Fast",
    TRIP = "Trip",
    ENTANGLE = "Entangle",
    SLOW = "Slow",
    DISTRACT = "Distract",
    WRAP = "Wrap",
    TIRING = "Tiring",
    TRAP_BLADE = "Trap blade",
    DANGEROUS = "Dangerous",
    IMPRECISE = "Imprecise",
    RELOAD_1 = "Reload",
    RELOAD_2 = "Reload II",
    RELOAD_3 = "Reload III",
    RELOAD_4 = "Reload IV",
    RELOAD_5 = "Reload V",
    RELOAD_6 = "Reload VI",
    FASTER_RELOAD = "Faster reload",
    PISTOL = "Pistol",
    REPEATER = "Repeater",
    REPEATER_2 = "Repeater II",
    REPEATER_4 = "Repeater IV",
    SPREAD_3 = "Spread III",
    SPREAD_5 = "Spread V",
    ACCURATE = "Accurate",
    BLAST_4 = "Blast IV",
    BLAST_5 = "Blast V",
    INFECTED = "Infected"
}

export const enum ItemGroup {
    CLOTHES,
    FOOD,
    TOOLS,
    BOOKS,
    DRUGS,
    HERBS,
    PROSTHETICS,
    MISC
}

export const enum ItemGroupLabel {
    CLOTHES = "Clothes",
    FOOD = "Food",
    TOOLS = "Tools",
    BOOKS = "Books",
    DRUGS = "Drugs",
    HERBS = "Herbs and Draughts",
    PROSTHETICS = "Prosthetics",
    MISC = "Miscellaneous Trappings"
}

export const enum Status {
    BRASS_1,
    BRASS_2,
    BRASS_3,
    SILVER_1,
    SILVER_2,
    SILVER_3,
    GOLD_1,
    GOLD_2,
    GOLD_3
}

// Magic Specifications

/**
 * Winds of magic
 * Every actor is tied to one of them, or to none. The wind decides which magical talent they
 * may take, how their Channelling skill is named, and which spells they may learn
 */
export const enum Wind {
    NONE = "None",
    AQSHY = "Aqshy",
    AZYR = "Azyr",
    CHAMON = "Chamon",
    DHAR = "Dhar",
    GHUR = "Ghur",
    GHYRAN = "Ghyran",
    HYSH = "Hysh",
    SHYISH = "Shyish",
    ULGU = "Ulgu"
}
export type WindName = 'NONE' | 'AQSHY' | 'AZYR' | 'CHAMON' | 'DHAR' | 'GHUR' | 'GHYRAN' | 'HYSH' | 'SHYISH' | 'ULGU';

// Spell Specifications

export const enum SpellType {
    SPELL,
    CANTRIP
}

/**
 * Spell domains
 * Petty and arcane spells are open to any caster holding the matching talent, while the others
 * are keyed on a wind of magic and named after the lore that wind carries
 */
export const enum SpellDomain {
    PETTY = "Petty",
    ARCANE = "Arcane",
    AQSHY = "Fire",
    AZYR = "Heavens",
    CHAMON = "Metal",
    DHAR = "Dark",
    GHUR = "Beasts",
    GHYRAN = "Life",
    HYSH = "Light",
    SHYISH = "Death",
    ULGU = "Shadow"
}

export const enum SpellTarget {
    SELF = "Self",
    ONE = "One",
    AOE = "AoE",
    SPECIAL = "See Description"
}

export const enum SpellTargetRadius {
    WILL_BONUS = "Willpower Bonus",
    SPECIAL = "Special"
}

export const enum SpellRange {
    SELF = "Self",
    WILL = "Willpower",
    TOUCH = "Touch",
    ONE = "One"
}

export const enum SpellDuration {
    INSTANT = "Instant",
    WILL_BONUS = "Willpower Bonus",
    SPECIAL = "Special",
    NUMBER = "Number",
    INIT_BONUS = "Initiative Bonus",
    WILL = "Willpower",
}

export const enum SpellEffectType {
    MAGIC_MISSILE,
    SCALING_DAMAGE,
    CONDITION,
    SPECIAL
}

export const enum Direction {
    DOWN = 2,
    LEFT = 4,
    RIGHT = 6,
    UP = 8,
}

export const enum ConditionId {
    ABLAZE = "ABLAZE",
    BLEEDING = "BLEEDING",
    BLINDED = "BLINDED",
    DEAFENED = "DEAFENED",
    ENTANGLED = "ENTANGLED",
    FATIGUED = "FATIGUED",
    POISONED = "POISONED",
    PRONE = "PRONE",
    STUNNED = "STUNNED",
    SURPRISED = "SURPRISED",
    UNCONSCIOUS = "UNCONSCIOUS"
}

export const enum ConditionRemoval {
    AUTO,
    TEST,
    NONE
}

export const enum CareerStatusTier {
    BRASS = "Brass",
    SILVER = "Silver",
    GOLD = "Gold"
}

export const enum CareerClass {
    ACADEMIC = "Academic",
    BURGHER = "Burgher",
    COURTIER = "Courtier",
    PEASANT = "Peasant",
    RANGER = "Ranger",
    RIVERFOLK = "Riverfolk",
    ROGUE = "Rogue",
    WARRIOR = "Warrior"
}

export const enum BattlerAIType {
    LAZY = "LAZY",
    DEFAULT = "DEFAULT",
    LAZY_RANGED = "LAZY_RANGED",
    SMART_RANGED = "SMART_RANGED",
    DEBUG = "DEBUG"
}

export const enum BattleOption {
    WAIT,
    WALK,
    RUN,
    CHARGE,
    DISENGAGE,
    SWITCH_WEAPONS,
    MELEE_ATTACK,
    RANGED_ATTACK,
    USE_SPELL,
    CHANNELLING,
    USE_ITEM,
    RELOAD,
    MOMENTUM_TRANSFER,
    DEFEND
}

/**
 * Battle menu commands that can be repeated from the "Recent" menu (see Game_Actor.registerRecentBattleCommand)
 * Wait is never registered
 */
export const enum BattleCommand {
    WALK = "walk",
    RUN = "run",
    CHARGE = "charge",
    SWITCH_WEAPONS = "switchWeapons",
    ATTACK = "attack",
    RELOAD = "reload",
    SPELL = "spell",
    CHANNELLING = "channelling",
    DEFEND = "defend",
    MOMENTUM_TRANSFER = "momentumTransfer",
    MOMENTUM_DISENGAGE = "momentumDisengage",
    MOMENTUM_OFF_HAND_ATTACK = "momentumOffHandAttack"
}

export const enum BattleTargetType {
    BATTLER,
    TILE
}

export const enum GameActionUsableObject {
    WEAPON,
    SPELL,
    ITEM
}


/**
 * Sort orders of the shop lists, cycled with the sort key
 */
export const enum ShopSortOrder {
    NAME = "NAME",
    WEIGHT = "WEIGHT",
    PRICE = "PRICE"
}

/**
 * Tabs of the shop menu
 */
export const enum ShopMode {
    BUY = "BUY",
    SELL = "SELL"
}
