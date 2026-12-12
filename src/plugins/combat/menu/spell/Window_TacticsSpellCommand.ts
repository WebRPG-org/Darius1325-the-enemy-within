// $PluginCompiler TEW_Combat.js

import TEW from "../../../_types/tew";
import { SpellDomain } from "../../../_types/enum";
import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsSpellCommand
//
// The Spells window: Channelling, then the spell domains the caster knows spells from (Arcane, then their wind).
// Each domain opens its spell list (Window_TacticsSpellList).

function Window_TacticsSpellCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsSpellCommand.IMAGE_CACHE_RID = 'battleSpellCommand';
Window_TacticsSpellCommand.TEXT_MAX_WIDTH = 150;
Window_TacticsSpellCommand.DOMAIN_SYMBOL = 'spellDomain';
Window_TacticsSpellCommand.ICON_NAMES = ['icon_battleCommand_channelling', 'icon_battleCommand_spell'];

Window_TacticsSpellCommand.DOMAIN_ORDER = [
    SpellDomain.PETTY,
    SpellDomain.ARCANE,
    SpellDomain.AQSHY,
    SpellDomain.AZYR,
    SpellDomain.DHAR,
    SpellDomain.GHUR,
    SpellDomain.GHYRAN,
    SpellDomain.CHAMON,
    SpellDomain.HYSH,
    SpellDomain.SHYISH,
    SpellDomain.ULGU
];

export default Window_TacticsSpellCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsSpellCommand.prototype.constructor = Window_TacticsSpellCommand;

Window_TacticsSpellCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

/**
 * Domain commands carry their domain group as ext (see Window_TacticsSpellList.domainGroup)
 */
Window_TacticsSpellCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionChannelling, TEW.COMBAT.SYSTEM.actionChannelling,
            BattleManager.canAct(), null, 'icon_battleCommand_channelling');
        this.knownDomains().forEach((domain: SpellDomain) => {
            this.addIconCommand(this.domainName(domain), Window_TacticsSpellCommand.DOMAIN_SYMBOL,
                BattleManager.canAct(), domain, 'icon_battleCommand_spell');
        });
    }
};

/**
 * Domains of the actor's spells, Arcane first
 */
Window_TacticsSpellCommand.prototype.knownDomains = function(): SpellDomain[] {
    const domains: SpellDomain[] = [];
    for (let spellId of this._actor.knownSpells()) {
        const domain = TEW.DATABASE.SPELLS.SET[spellId].domain;
        if (!domains.includes(domain)) {
            domains.push(domain);
        }
    }
    return domains.sort((a, b) =>
        Window_TacticsSpellCommand.DOMAIN_ORDER.indexOf(a)
        - Window_TacticsSpellCommand.DOMAIN_ORDER.indexOf(b)
    );
};

/**
 * Lore spells are named after their wind, e.g. "Aqshy"
 */
Window_TacticsSpellCommand.prototype.domainName = function(domain: SpellDomain): string {
    if (domain === SpellDomain.ARCANE) {
        return TEW.COMBAT.SYSTEM.spellDomainArcane;
    }
    const windId = TEW.MAGIC.WIND_IDS.find(wind => TEW.MAGIC.WIND_DOMAINS[wind] === domain);
    return windId ? TEW.MAGIC.WIND_NAMES[windId] : domain;
};

Window_TacticsSpellCommand.prototype.menuLevel = function() {
    return 2;
};
Window_TacticsSpellCommand.prototype.textMaxWidth = function() {
    return Window_TacticsSpellCommand.TEXT_MAX_WIDTH;
};
Window_TacticsSpellCommand.prototype.imageCacheRid = function() {
    return Window_TacticsSpellCommand.IMAGE_CACHE_RID;
};
Window_TacticsSpellCommand.prototype.icons = function() {
    return Window_TacticsSpellCommand.ICON_NAMES;
};
