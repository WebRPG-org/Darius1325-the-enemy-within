// $PluginCompiler TEW_Combat.js

import TEW from "../../../_types/tew";
import { SpellDomain } from "../../../_types/enum";
import { Spell } from "../../../_types/spell";
import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsSpellList
//
// Spells of the domain chosen in the Spells window (Window_TacticsSpellCommand)

function Window_TacticsSpellList() {
    this.initialize.apply(this, arguments);
}

Window_TacticsSpellList.IMAGE_CACHE_RID = 'battleSpellList';
Window_TacticsSpellList.TEXT_MAX_WIDTH = 240;
Window_TacticsSpellList.SYMBOL = 'spell';
Window_TacticsSpellList.ICON_NAMES = ['icon_battleCommand_spell'];

export default Window_TacticsSpellList.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsSpellList.prototype.constructor = Window_TacticsSpellList;

Window_TacticsSpellList.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
    this._domainGroup = SpellDomain.ARCANE;
};

// To call before setActor
Window_TacticsSpellList.prototype.setDomainGroup = function(domainGroup: SpellDomain) {
    this._domainGroup = domainGroup;
};

/**
 * Spell commands carry their spell ID as ext
 */
Window_TacticsSpellList.prototype.makeCommandList = function() {
    if (this._actor) {
        this._actor.knownSpells()
            .filter((spellId: string) => TEW.DATABASE.SPELLS.SET[spellId].domain === this._domainGroup)
            .forEach((spellId: string) => {
                const spell: Spell = TEW.DATABASE.SPELLS.SET[spellId];
                this.addIconCommand(spell.name, Window_TacticsSpellList.SYMBOL, BattleManager.canAct(), spellId,
                    'icon_battleCommand_spell');
            });
    }
};

/**
 * The last spell cast is selected by default
 */
Window_TacticsSpellList.prototype.selectLast = function() {
    this.select(Math.max(this.findExt(this._actor ? this._actor.lastSpellId() : null), 0));
};

Window_TacticsSpellList.prototype.menuLevel = function() {
    return 3;
};
Window_TacticsSpellList.prototype.textMaxWidth = function() {
    return Window_TacticsSpellList.TEXT_MAX_WIDTH;
};
Window_TacticsSpellList.prototype.imageCacheRid = function() {
    return Window_TacticsSpellList.IMAGE_CACHE_RID;
};
Window_TacticsSpellList.prototype.icons = function() {
    return Window_TacticsSpellList.ICON_NAMES;
};
