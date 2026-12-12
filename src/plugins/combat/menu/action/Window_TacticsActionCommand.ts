// $PluginCompiler TEW_Combat.js

import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsActionCommand
//
// The window for selecting an actor's action on the tactics screen.

function Window_TacticsActionCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsActionCommand.IMAGE_CACHE_RID = 'battleActionCommand';
Window_TacticsActionCommand.TEXT_MAX_WIDTH = 150;
// Attack or Reload, Spells, Skills, Defend, Use item
// TODO dedicated skills, defend and item icons: existing icons are used as placeholders
Window_TacticsActionCommand.ICON_NAMES = ['icon_battleCommand_attack', 'icon_battleCommand_spell', 'icon_battleCommand_action', 'icon_battleCommand_switchWeapons', 'icon_battleCommand_move'];

export default Window_TacticsActionCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsActionCommand.prototype.constructor = Window_TacticsActionCommand;

Window_TacticsActionCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

Window_TacticsActionCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this.addAttackCommand();
        this.addSpellOrPrayerCommand();
        // TODO skills, displayed only for now
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionSkills, TEW.COMBAT.SYSTEM.actionSkills,
            false, null, 'icon_battleCommand_action');
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionDefend, TEW.COMBAT.SYSTEM.actionDefend,
            BattleManager.canAct(), null, 'icon_battleCommand_action');
        // TODO items, displayed only for now
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionUseItem, TEW.COMBAT.SYSTEM.actionUseItem,
            false, null, 'icon_battleCommand_action');
    }
};

/**
 * An empty reloadable weapon (blackpowder, engineering, crossbow) must be reloaded before attacking
 */
Window_TacticsActionCommand.prototype.addAttackCommand = function() {
    if (this._actor.needsReload()) {
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionReload, TEW.COMBAT.SYSTEM.actionReload,
            BattleManager.canAct(), null, 'icon_battleCommand_attack');
    } else {
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionAttack, TEW.COMBAT.SYSTEM.actionAttack,
            BattleManager.canAct(), null, 'icon_battleCommand_attack');
    }
};

Window_TacticsActionCommand.prototype.addSpellOrPrayerCommand = function() {
    if (this._actor.knownSpells().length > 0) {
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionSpell, TEW.COMBAT.SYSTEM.actionSpell,
            BattleManager.canAct(), null, 'icon_battleCommand_spell');
    } else if (this._actor.knownPrayers().length > 0) {
        this.addIconCommand(TEW.COMBAT.SYSTEM.actionPrayer, TEW.COMBAT.SYSTEM.actionPrayer,
            BattleManager.canAct(), null, 'icon_battleCommand_spell');
    }
};

Window_TacticsActionCommand.prototype.select = function(index: number) {
    const changed = index >= 0 && index !== this.index();
    Window_Selectable.prototype.select.call(this, index);
    if (changed) {
        this.refresh();
        BattleManager.refreshMoveTiles();
    }
};

Window_TacticsActionCommand.prototype.menuLevel = function() {
    return 1;
};
Window_TacticsActionCommand.prototype.textMaxWidth = function() {
    return Window_TacticsActionCommand.TEXT_MAX_WIDTH;
};
Window_TacticsActionCommand.prototype.imageCacheRid = function() {
    return Window_TacticsActionCommand.IMAGE_CACHE_RID;
};
Window_TacticsActionCommand.prototype.icons = function() {
    return Window_TacticsActionCommand.ICON_NAMES;
};
