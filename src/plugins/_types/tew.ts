// ----------------------

// File: tew.ts
// Author: Ersokili, 7evy, Sebibebi67
// Date: 12/04/2025
// Description: This file contains the type definitions for the TEW object. It includes the properties and types of each object in the TEW object, as well as the available constants and methods. The file is used to define the TEW object and its properties in the game.

// ----------------------
// Imports
// ----------------------

import { Armor } from "./armor";
import { Item } from "./item";
import { Competence } from "./competence";
import { NPC } from "./npc";
import { Spell } from "./spell";
import { Talent } from "./talent";
import { MeleeWeapon } from "./meleeWeapon";
import { RangedWeapon } from "./rangedWeapon";
import { Ammunition } from "./ammunition";
import { ArmorGroup, BattlerAIType, HitLocation, SpellDomain, WeaponGroup, WeaponQuality, Wind, WindName } from "./enum";
import {Game_BattlerBase} from "../base/stats/Game_BattlerBase";
import { Troop } from "./troop";
import { Quest } from "./quest";
import { Glossary } from "./glossary";
import { TutorialCategory } from "./tutorial";
import { CharacterDescription } from "./characterDescription";
import { JournalDocument } from "./journalDocument";
import { Critical, CriticalLocation, CriticalUtilities } from "./critical";
import { Condition } from "./condition";
import { Career, CareerPath } from "./career";
import { SpecialisationGroup, SpecialisationPick } from "./specialisation";
import { BattlerAI } from "./battlerAI";
import { Combat } from "./combat";
import { MerchantState, Shop, ShopEntry, ShopGood } from "./shop";
import { Availability, ShopSortOrder } from "./enum";

/** Storage object for all TEW plugins */
const TEW: {
    /**
     * Fixed game data, duplicated in various data structures to improve performance
     * All entities are referenced by their name in all caps as ID
     */
    DATABASE?: {
    
        /** Icon references for readability */
        ICONS?: {
            SET?: Record<string, number>;
        };
        
        /** Equipable armors */
        ARMORS?: {
            /** All armors by ID */
            SET?: Record<string, Armor>;
            IDS?: string[];
            /** Decoupled map of armors */
            ARRAY?: [string, Armor][];
        };

        /**
         * Equipable weapons
         * No duplicate ID between melee and ranged weapons
         */
        WEAPONS?: {
            /** All melee weapons by ID (based on weapon skill) */
            MELEE_SET?: Record<string, MeleeWeapon>;
            /** All ranged weapons by ID (based on ballistic skill) */
            RANGED_SET?: Record<string, RangedWeapon>;
            /** All ammunition by ID (for weapons with the RELOAD/RELOAD_X quality */
            AMMO_SET?: Record<string, Ammunition>;
            /** All weapon IDs in alphabetical order */
            IDS?: string[];
            /** Decoupled map of all weapons */
            ARRAY?: [string, MeleeWeapon | RangedWeapon][];
            /** Weapon group IDs */
            GROUP_IDS?: string[];
            /** Ammunition IDs in alphabetical order */
            AMMO_IDS?: string[];
            /** Decoupled map of all ammo */
            AMMO_ARRAY?: [string, Ammunition][];
        };

        /**
         * Skills for every PC and NPC
         * Called 'competences' or 'comps' internally to avoid conflicts with base RMMV skills
         */
        COMPS?: {
            /** All skills by ID */
            SET?: Record<string, Competence>;
            IDS?: string[];
            /** Decoupled map of base skills (available to every character) */
            BASE_ARRAY?: [string, Competence][];
            /** Decoupled map of advanced skills (unavailable if not unlocked) */
            ADVANCED_ARRAY?: [string, Competence][];
            /** Grouped skills by group ID, derived at load from the skills' own `group` fields */
            GROUPS?: Record<string, SpecialisationGroup>;
            /**
             * Wildcard entries the careers may list, by wildcard ID
             * Holds one entry per group (MELEE_ANY) plus the picks drawn from a narrower pool,
             * such as LORE_LOCAL_ANY and STEALTH_RURAL_OR_URBAN
             */
            PICKS?: Record<string, SpecialisationPick>;
        };

        /** Carriable items */
        ITEMS?: {
            /** All items by ID */
            SET?: Record<string, Item>;
            IDS?: string[];
            /** Decoupled map of items */
            ARRAY?: [string, Item][];
        };

        /** Usable spells */
        SPELLS?: {
            /** All spells by ID */
            SET?: Record<string, Spell>;
            IDS?: string[];
            /** Decoupled map of spells */
            ARRAY?: [string, Spell][];
        };
        
        /** Learnable talents */
        TALENTS?: {
            /** All talents by ID */
            SET?: Record<string, Talent>;
            IDS?: string[];
            /** Decoupled map of talents */
            ARRAY?: [string, Talent][];
            /** Grouped talents by group ID, derived at load from the talents' own `group` fields */
            GROUPS?: Record<string, SpecialisationGroup>;
            /**
             * Wildcard entries the careers may list, by wildcard ID
             * Holds one entry per group (STRIDER_ANY) plus the picks drawn from a narrower pool,
             * such as SAVANT_LOCAL_ANY and ACUTE_SENSE_TASTE_OR_TOUCH
             */
            PICKS?: Record<string, SpecialisationPick>;
        };

        /** Pursuable careers */
        CAREERS?: {
            /** All career paths by ID, each holding its four levels in order */
            PATHS?: Record<string, CareerPath>;
            /** All careers by ID, an ID being a path ID and a level (APOTHECARY_1) */
            SET?: Record<string, Career>;
            /** Career path IDs */
            PATH_IDS?: string[];
            /** Career IDs */
            IDS?: string[];
            /** IDs of the careers giving access to magic, i.e. holding the Language (Magick) skill */
            MAGICAL_IDS?: string[];
        }

        /** Relevant data for NPCs */
        NPCS?: {
            /** All NPCs by ID */
            SET?: Record<string, NPC>;

            TROOPS?: Record<string, Troop>;

            AI?: Record<keyof typeof BattlerAIType, BattlerAI>;

            UTILITIES?: {[key: string]: any};
        };

        CONDITIONS?: Record<string, Condition>;

        /** Building blocks for the handlers of critical tables */
        CRITICAL_UTILITIES?: CriticalUtilities;

        /**
         * Critical wound tables by body location, rolled on with a d100 (wfrp5e.pdf p173-176)
         * Inflicted by a Critical Hit: a double on a successful melee or ranged test
         */
        WEAPON_CRITICALS?: Record<CriticalLocation, Critical[]>;

        /** Critical wound table used for each hit location */
        HIT_LOCATION_CRITICALS?: Record<number, CriticalLocation>;

        /**
         * Oops! table, rolled on with a d10 (wfrp5e.pdf p165)
         * Triggered by a Fumble: a double on a failed melee or ranged test
         */
        WEAPON_FUMBLES?: Critical[];

        /**
         * Miscast tables, rolled on with a d100 (wfrp5e.pdf p238-239)
         * Triggered by a double on a Casting test, or on a failed Channelling test
         */
        MAGIC_CRITICALS?: {
            MINOR?: Critical[];
            MAJOR?: Critical[];
            PRAYER?: Critical[];
        };

        /** Quest progression, displayed in quest log and controlled by $gameVariables:
         *   0 is locked, 1 through 999 are steps for long quests, 1000 is done */
        QUESTS?: Quest[];

        /** Glossary entries, displayed in glossary and controlled by an id list: */
        GLOSSARY?: Glossary[];

        /** Tutorial entries, displayed in tutorials and controlled by an id list: */
        TUTORIALS?: TutorialCategory[];

        /** Character entries, displayed in character notes and controlled by an id list: */
        CHARACTER_DESCRIPTIONS?: CharacterDescription[];

        /** Documents, displayed in gathered evidence and controlled by an id list: */
        JOURNAL_DOCUMENTS?: JournalDocument[];

        /**Combats*/
        COMBATS?: Record<string, Combat>;

        /** Merchants' goods and prices */
        SHOPS?: {
            /** All shops by merchant NPC ID (from TEW.DATABASE.NPCS.SET) */
            SET?: Record<string, Shop>;
        };

        HIT_LOCATION_TABLE?: Record<number, { min: number; max: number }>;
    };

    /**
     * Experience spending rules, following the 5th edition (wfrp5e.pdf, p191)
     * Costs are expressed per advance and increase with the number of advances already bought
     */
    LEVELLING?: {
        /** Value added to a characteristic or a competence by one advance */
        ADVANCE_STEP?: number;
        /** XP cost of one characteristic advance, indexed by the number of advances already taken */
        CHARACTERISTIC_COSTS?: number[];
        /** XP cost of one competence advance, indexed by the number of advances already taken */
        COMPETENCE_COSTS?: number[];
        /** XP cost of a talent which has not been acquired yet */
        TALENT_COST?: number;
        /** XP cost of a petty spell in the first bracket, paid once more per further bracket */
        PETTY_SPELL_COST?: number;
        /** XP cost of an arcane spell in the first bracket, paid once more per further bracket */
        ARCANE_SPELL_COST?: number;
        /** Number of known spells covered by one cost bracket, past the first one */
        SPELL_BRACKET_SIZE?: number;
        /** Index of the last spell cost bracket, which every larger number of known spells falls in */
        SPELL_LAST_BRACKET?: number;
        /** Spells of the chosen lore granted for free upon learning the Arcane Magic talent */
        FREE_ARCANE_SPELLS?: number;

        /**
         * Number of advances a characteristic bonus or a competence value stands for
         * @param value points gained through advances
         * @returns the number of full advances, a remainder not counting as one
         */
        advancesFromValue?: (value: number) => number;
        /**
         * Cost of the next characteristic advance
         * @param advances number of advances already bought
         * @returns the XP cost of the following advance, Infinity past the end of the table
         */
        characteristicCost?: (advances: number) => number;
        /**
         * Cost of the next competence advance
         * @param advances number of advances already bought
         * @returns the XP cost of the following advance, Infinity past the end of the table
         */
        competenceCost?: (advances: number) => number;
        /**
         * Total cost of every characteristic advance between two advance counts
         * @param fromAdvances number of advances already bought
         * @param toAdvances targeted number of advances
         * @returns the total XP cost
         */
        characteristicRangeCost?: (fromAdvances: number, toAdvances: number) => number;
        /**
         * Total cost of every competence advance between two advance counts
         * @param fromAdvances number of advances already bought
         * @param toAdvances targeted number of advances
         * @returns the total XP cost
         */
        competenceRangeCost?: (fromAdvances: number, toAdvances: number) => number;
        /**
         * Cost bracket a number of known spells falls in
         * @param known number of spells already known in the pool
         * @returns 0 for up to 5 spells, then one more per five spells, up to SPELL_LAST_BRACKET
         */
        spellBracket?: (known: number) => number;
        /**
         * Cost of one more spell in a pool
         * @param known number of spells already known in the pool
         * @param cost the pool's base cost, paid once per bracket
         * @returns the XP cost of the following spell
         */
        spellCost?: (known: number, cost: number) => number;
        /**
         * Total cost of every spell bought between two pool sizes
         * @param fromKnown number of spells already known in the pool
         * @param toKnown targeted number of spells
         * @param cost the pool's base cost, paid once per bracket
         * @returns the total XP cost
         */
        spellRangeCost?: (fromKnown: number, toKnown: number, cost: number) => number;
    };

    /**
     * Winds of magic and the talents, competences and spell domains they are tied to
     * Petty magic and the generic arcane spells belong to no wind, and neither do the lesser
     * lores (Hedgecraft, Witchery) which specific careers grant outright
     */
    MAGIC?: {
        /** Every wind a character may be tied to, NONE excluded */
        WIND_IDS?: WindName[];
        /** Display name of every wind, NONE included */
        WIND_NAMES?: Record<string, Wind>;

        /** ID of the Petty Magic talent */
        PETTY_TALENT?: string;
        /** ID of the bare Arcane Magic talent, transformed into the wind's own once acquired */
        ARCANE_TALENT?: string;
        /** Arcane Magic talent granted by each wind, Dhar excluded as it grants no Arcane Lore */
        ARCANE_TALENTS?: Record<string, string>;
        /** Arcane Magic talents belonging to a lesser lore, which no wind grants */
        LESSER_ARCANE_TALENTS?: string[];
        /**
         * Whether a talent is one of the eight Arcane Lores keyed on a wind
         * @param talentId ID of the talent
         * @returns true for an ARCANE_TALENTS entry, false for a lesser lore or anything else
         */
        isWindArcaneTalent?: (talentId: string) => boolean;
        /** ID of the ungrouped Channelling competence, renamed after the caster's wind */
        CHANNELLING_COMP?: string;
        /** ID of the competence marking a career as magical */
        MAGIC_COMP?: string;
        /** Career talent entry resolved to ARCANE_TALENT */
        ARCANE_MAGIC_ANY?: string;

        /** Lore spells each wind gives access to */
        WIND_DOMAINS?: Record<string, SpellDomain>;

        /** Pool holding the petty spells */
        PETTY_POOL?: string;
        /** Pool holding the generic arcane spells and every lore spell */
        ARCANE_POOL?: string;
        /**
         * Pool a spell domain is priced in
         * @param domain the spell's domain
         * @returns PETTY_POOL or ARCANE_POOL
         */
        spellPool?: (domain: SpellDomain) => string;
    };

    /** Constants used in menu plugins for readability */
    MENU?: {
        /** Links commands (used to control interactions with windows) to human-readable names */
        COMMAND_NAMES?: Record<number, string>;

        /** Input key toggling levelling mode in the status menu */
        LEVEL_UP_KEY?: string;
        /** Human-readable name of LEVEL_UP_KEY, displayed in the status menu topbar */
        LEVEL_UP_KEY_LABEL?: string;

        /** Width left to the career name drawn next to an actor's name */
        CAREER_LABEL_WIDTH?: number;

        /** Common line height for several menus */
        LINE_HEIGHT?: number;
        /** Common text vertical padding */
        STANDARD_PADDING?: number;
        /** Menu window background vertical padding on top of standard padding */
        WINDOW_BACKGROUND_PADDING?: number;

        /** Status menu tab switch height */
        STATUS_WINDOW_TOPBAR_HEIGHT?: number;
        /** Common height for footer help windows */
        STATUS_WINDOW_BOTTOM_DESCRIPTION_HEIGHT?: number;

        /** Inventory menu tab switch height */
        INVENTORY_WINDOW_TOPBAR_HEIGHT?: number;

        JOURNALS_LEFT_PAGE_X_OFFSET: number;
        JOURNALS_RIGHT_PAGE_X_OFFSET: number;
        JOURNALS_PAGE_CONTENT_AREA: { y: number; w: number; h: number; };
        JOURNALS_CONTENT_AREA: { x: number, y: number; w: number; h: number; };
    };

    /** Playable character data */
    CHARACTERS?: {
        /** Associates PC names to their party number in RMMV's database */
        SET?: Record<string, number>;

        /** PC names */
        ARRAY?: string[];
        /** Associates stat IDs to their param number (0 through 10) */
        STATS?: Record<string, number>;
        /** Stat full names ordered by param number */
        STATS_VERBOSE?: string[];
        /**
         * Skill values for a new character
         * Base skills start at 0 advances, advanced ones hold no entry until they are learnt
         */
        BASE_COMP_VALUES?: Record<string, number>;
    };

    /** Dice utilities */
    DICE?: {
        /** Set of points to draw a 10-sided die */
        DIE_10_POINTS?: [number, number][];

        /**
         * Compute a stat bonus
         * @param value character's stat value
         * @returns the tens digit
         */
        bonus?: (value: number) => number;
        /**
         * Draw a line on the canvas
         * @param context the canvas
         * @param start the start point
         * @param end the end point
         * @returns void
         */
        drawLine?: (context: any, start: [number, number], end: [number, number]) => void;
        /**
         * Display the result of a dice roll
         * @param range max value of the roll
         * @returns the roll's result
         */
        displayDiceRoll?: (range?: number) => number;
        /**
         * Roll a range-sided die
         * @param range max value of the roll
         * @returns the result between 1 and range included
         */
        roll?: (range?: number) => number;

        invertRoll?: (roll: number) => number;

        /**
         * Hit location matching a d100 roll (see TEW.DATABASE.HIT_LOCATION_TABLE)
         */
        hitLocationFromRoll?: (roll: number) => HitLocation;

        /**
         * Roll a 10-sided die and add the result to the actor's initiative bonus.
         * Used to determine turn order
         * @param battler the battler to roll initiative for
         * @returns void
         */
        rollInitiative?: (battler: Game_BattlerBase) => number;

        skillTest?: (
            battler: Game_BattlerBase,
            compId: string,
            slModifier?: number,
            hidden?: boolean,
            advantages?: number
        ) => {
            sl: number,
            success: boolean,
            /**
             * Whether a double was rolled. On a critical roll, success is decided before SL modifiers:
             * a critical success (critical && success) or a critical failure (critical && !success)
             */
            critical: boolean,
            /** Final d100 roll, after advantage or disadvantage */
            roll: number
        };

        /**
         * Whether a d100 roll is a success before any SL modifier applies,
         * which decides between a critical success and a critical failure (5th edition)
         * @param compValue tested value
         * @param roll d100 roll
         */
        isRawSuccess?: (compValue: number, roll: number) => boolean;

        /**
         * Whether a d100 roll is a double (11, 22... 99, and 100 as 00)
         */
        isDouble?: (roll: number) => boolean;

        opposedTest?: (
            value: number,
            opposedValue: number,
            slModifier?: number,
            opposedSLModifier?: number,
            advantages?: number
        ) => {
            sl: number,
            success: boolean,
            criticalPlayer: boolean
        };

        combatOpposedSkillTest?: (
            compValueAttacker: number,
            compValueDefender: number,
            isAttackerPlayer: boolean,
            isDefenderPlayer: boolean,
            slModifierAttacker?: number,
            slModifierDefender?: number,
            advantagesAttacker?: number,
            advantagesDefender?: number
        ) => {
            rollAttacker: number,
            rollDefender: number,
            slAttacker: number,
            slDefender: number,
            success: boolean,
            /** Whether the attacker rolled a double */
            criticalAttacker: boolean,
            /** Whether the defender rolled a double */
            criticalDefender: boolean,
            /** Whether the attacker's test succeeded before SL modifiers (decides between Critical Hit and Fumble) */
            rawSuccessAttacker: boolean,
            /** Whether the defender's test succeeded before SL modifiers (decides between Critical Hit and Fumble) */
            rawSuccessDefender: boolean,
            hitLocation: HitLocation
        };
    };

    /** Battle system constants and utilities */
    COMBAT?: {
        /** Constants to control the battle system */
        SYSTEM?: {
            /** Default range for actions, spells and items */
            actionRange?: string;

            /** Max movement in one turn */
            mvp?: number;

            /** Run distance = walk distance * runMultiplier */
            runMultiplier?: number;

            /** Modifier of the athletics test rolled when charging */
            chargeTestModifier?: number;

            /** ??? */
            durationStartSprite?: number;

            /** Opacity of the tile grid */
            gridOpacity?: number;

            /** Selector PNG filename without extension */
            selectorFile?: string;

            /** How fast the selector moves when maintaining arrow keys */
            selectorSpeed?: number;

            /** Color for highlighting tiles with allies */
            allyScopeColor?: string;

            /** Color for highlighting tiles with enemies */
            enemyScopeColor?: string;

            /** Color for highlighting possible movement */
            moveScopeColor?: string;

            /** Color for highlighting AOE attacks/items */
            aoeHighlightColor?: string;

            /** Whether to end turn automatically after all characters acted */
            autoTurnEnd?: boolean;

            /** Whether victory requires killing all enemies */
            clearAll?: boolean;

            /** ??? */
            fadeOutEnd?: boolean;

            /** ??? */
            setTransparentUnit?: boolean;

            /** Whether to display text during the transition from map to battle */
            showBattleStart?: boolean;

            /** ??? */
            showFaceUnit?: boolean;

            /** Whether to show HP gauges under battlers */
            showHpGauge?: boolean;

            /** ??? */
            showInformationWindow?: boolean;

            /** Whether to display icons for status */
            showStateIcon?: boolean;

            /** Text displayed during the battle start transition */
            battleStartTerm?: string;

            /** Unused */
            criticalRateTerm?: string;

            /** Unused */
            damageTerm?: string;

            /** Unused */
            drainTerm?: string;

            /** Unused */
            endTurnTerm?: string;

            /** Unused */
            hitRateTerm?: string;

            /** Unused */
            recoverTerm?: string;

            /** Wait action name */
            wait?: string;

            /** Wait skill ID */
            waitSkillId?: number;

            /** ??? */
            battleStartId?: number;

            /** Whether the battle is lost */
            isDefeated?: boolean;

            move?: string;

            action?: string;

            /** Battle menu commands names */
            moveWalk?: string;
            moveRun?: string;
            moveCharge?: string;
            moveSwitchWeapon?: string;
            actionAttack?: string;
            actionReload?: string;
            actionSpell?: string;
            actionChannelling?: string;
            actionSkills?: string;
            actionDefend?: string;
            actionUseItem?: string;
            recent?: string;

            /** Name of the spell domain grouping petty and arcane spells in the Spells battle menu */
            spellDomainArcane?: string;

            /** Number of commands kept in the Recent battle menu */
            recentCommandsMax?: number;

            /** Message when reloading without ammunition: %1 is the battler, %2 the weapon */
            reloadNoAmmoMessage?: string;

            /** Momentum menu and free actions names */
            momentum?: string;
            momentumTransfer?: string;
            momentumDisengage?: string;
            momentumOffHandAttack?: string;

            /** Competence tested to transfer momentum to an ally */
            momentumTransferComp?: string;

            /** Modifier of the momentum transfer test */
            momentumTransferModifier?: number;

            /** Messages after a momentum transfer: %1 is the giver, %2 the ally */
            momentumTransferSuccess?: string;
            momentumTransferFailure?: string;

            /** Messages for critical effects: %1 is the battler suffering it, %2 the name of the critical entry */
            criticalWoundMessage?: string;
            fumbleMessage?: string;
            minorMiscastMessage?: string;
            majorMiscastMessage?: string;

            /** Die rolled on the Oops! table (fumbles) */
            fumbleDie?: number;

            /** Miscast roll bonus for each SL of channelled power lost on a fumbled Channelling test */
            channellingFumbleMiscastBonus?: number;
        }

        /**
         * Find the entry of a critical table matching a roll
         * @param table critical wound, fumble or miscast table
         * @param roll the (possibly modified) roll
         * @returns the matching entry, or the closest end of the table if none matches
         */
        findCritical?: (table: Critical[], roll: number) => Critical;
        /**
         * Extract effects from a weapon's qualities.
         * @param weaponId from TEW.DATABASE.WEAPONS.IDS
         * @returns Weapon's in-battle effects
         */
        getWeaponQualityEffects?: (weapon: MeleeWeapon | RangedWeapon) => {
            /** Modifier applied to SL when attacking (after success) */
            attackBonusSL: number;

            /** Modifier applied to SL when defending (after success/failure) */
            defenceBonusSL: number;

            /** Bonus armor points when defending */
            bonusAP: number;

            /** Ignored armor points when attacking */
            ignoredAP: number;

            /** Whether this weapon penetrates metal armor */
            ignoreMetalArmor: boolean;

            /** Standalone effects to be checked for at different steps of the battle phase */
            effects: Partial<Record<keyof typeof WeaponQuality, boolean>>;

            /** SLASH quality level */
            slashLevel: number;
        };

        /**
         * Extract battle info from a combination of armors
         * @param armorIds from TEW.DATABASE.ARMORS.IDS
         * @returns Armor types and PAs for each location
         */
        getArmorInfos?: (armorIds: string[]) => {
            headModifier: {
                type: ArmorGroup;
                modifier: number;
            }[];
            bodyModifier: {
                type: ArmorGroup;
                modifier: number;
            }[];
            legsModifier: {
                type: ArmorGroup;
                modifier: number;
            }[];
            armsModifier: {
                type: ArmorGroup;
                modifier: number;
            }[];
        };

        isMeleeWeapon?: (weapon: MeleeWeapon | RangedWeapon) => boolean;

        /**
         * Find the competence value associated with a weapon group.
         * If the battler does not have that competence, this function returns its base weapon or ballistic skill.
         * @param battler Game_BattlerBase
         * @param weaponGroup from TEW.DATABASE.WEAPONS.GROUP_IDS
         * @param isMelee true if the weapon is melee, false if it is ranged
         * @returns Whether the battler has the right competence and the effective value
         */
        getAttackCompOrDefault?: (battler: Game_BattlerBase, weaponGroup: WeaponGroup, isMelee: boolean) => {
            /**
             * Best competence to use for this weapon group
             */
            compId: string;
            /**
             * True if the battler has the competence matching weaponGroup
             */
            match: boolean;
            /**
             * Competence value used by the battler when fighting with this weaponGroup
             */
            value: number;
        };

        /**
         * Find the competence value associated with a weapon group.
         * If the battler does not have that competence, this function returns its base weapon or ballistic skill.
         * @param battler Game_BattlerBase
         * @param weaponGroup from TEW.DATABASE.WEAPONS.GROUP_IDS
         * @param isMelee true if the weapon is melee, false if it is ranged
         * @returns Whether the battler has the right competence and the effective value
         */
        getDefenceCompOrDefault?: (battler: Game_BattlerBase, weaponGroup: WeaponGroup, isMelee: boolean) => {
            /**
             * Best competence to use against this weapon group
             */
            compId: string;
            /**
             * True if the battler has the competence matching weaponGroup
             */
            match: boolean;
            /**
             * Competence value used by the battler when fighting with this weaponGroup
             */
            value: number;
        };

        /**
         * Find the weapon object from its ID.
         * @param weaponId from TEW.DATABASE.WEAPONS.IDS
         * @returns A weapon object
         */
        getWeaponFromId?: (weaponId: string) => MeleeWeapon | RangedWeapon;

        getWeaponReloadLevel?: (weaponData: RangedWeapon) => number;

        /**
         * Whether a weapon is held in the second hand when equipped (parry weapons and shields)
         */
        isSecondHandWeapon?: (weapon: MeleeWeapon | RangedWeapon) => boolean;
    };

    /** Shopping rules and utilities */
    SHOPS?: {
        /** Copper coins in a silver shilling */
        COPPER_PER_SILVER?: number;
        /** Copper coins in a gold crown (20 silver shillings) */
        COPPER_PER_GOLD?: number;
        /** Labels of each coin, used to display money (G, S and C) */
        GOLD_LABEL?: string;
        SILVER_LABEL?: string;
        COPPER_LABEL?: string;

        /** Game variable holding the NPC ID of the merchant opened by command302 */
        MERCHANT_VARIABLE_ID?: number;
        /** Game variable holding the haggling modifier of the current shop (percentage) */
        HAGGLE_VARIABLE_ID?: number;
        /** Competence used to haggle */
        HAGGLE_COMP?: string;
        /** Haggling modifiers (percentage, positive is in the player's favour) */
        HAGGLE_WIN?: number;
        HAGGLE_CRITICAL_WIN?: number;
        HAGGLE_LOSS?: number;
        HAGGLE_CRITICAL_LOSS?: number;
        /** Frames waited after the haggling roll, so the player can see the dice */
        HAGGLE_DICE_WAIT?: number;

        /** Share of a good's price a merchant pays when buying it from the party (percentage) */
        SELL_RATIO?: number;
        /** Chance (percentage) for a good to be in stock, by availability */
        AVAILABILITY_CHANCES?: Record<Availability, number>;
        /** ShopItem quantity meaning the good can be bought without limit */
        UNLIMITED?: number;
        /** Label displayed instead of an unlimited quantity */
        UNLIMITED_LABEL?: string;
        /** Max units traded in a single transaction */
        MAX_TRANSACTION?: number;

        /** Input key cycling through the sort orders */
        SORT_KEY?: string;
        /** Human-readable name of SORT_KEY, displayed in the shop topbar */
        SORT_KEY_LABEL?: string;
        /** Sort orders, in cycling order */
        SORT_ORDERS?: ShopSortOrder[];

        /**
         * Display an amount of money
         * @param copper amount in copper coins
         * @returns readable amount, such as "1G 4S 6C"
         */
        formatMoney?: (copper: number) => string;
        /** Whether an ID belongs to TEW.DATABASE.ITEMS.SET */
        isItem?: (id: string) => boolean;
        /** Whether an ID belongs to TEW.DATABASE.WEAPONS.MELEE_SET or RANGED_SET */
        isWeapon?: (id: string) => boolean;
        /** Whether an ID belongs to TEW.DATABASE.ARMORS.SET */
        isArmor?: (id: string) => boolean;
        /** Whether an ID belongs to TEW.DATABASE.WEAPONS.AMMO_SET */
        isAmmo?: (id: string) => boolean;
        /**
         * Find a good in the sellable databases (items, weapons, armors, ammunition)
         * @param id ID of the good, unique across these databases
         * @returns the good's data, undefined if not found
         */
        goodData?: (id: string) => ShopGood;
        /**
         * Icon of a good (group icon for items and ammunition)
         */
        goodIcon?: (id: string) => number;
        /**
         * Encumbrance of a good (0 for ammunition)
         */
        goodEnc?: (id: string) => number;
        /**
         * Price of a single unit, as items and ammunition are priced by batch
         * @returns price in copper coins
         */
        unitPrice?: (id: string) => number;
        /**
         * IDs shared by several sellable databases, checked when the menus load
         */
        duplicateIds?: () => string[];
        /**
         * Price paid by the party to buy one unit
         * @param basePrice unit price
         * @param multiplier merchant's multiplier (percentage)
         * @param haggle haggling modifier (percentage)
         */
        buyPrice?: (basePrice: number, multiplier: number, haggle: number) => number;
        /**
         * Price paid by the merchant to buy one unit from the party
         * @param basePrice unit price
         * @param multiplier merchant's multiplier (percentage)
         * @param haggle haggling modifier (percentage)
         */
        sellPrice?: (basePrice: number, multiplier: number, haggle: number) => number;
        /**
         * Sort shop entries
         */
        sortEntries?: (entries: ShopEntry[], order: ShopSortOrder) => ShopEntry[];
        /**
         * Create the saved progression of a merchant
         */
        newMerchantState?: () => MerchantState;
    };

    /** RMMV base functions stored for overriding */
    MEMORY?: Record<string, any>;
} = {};
export default TEW;
