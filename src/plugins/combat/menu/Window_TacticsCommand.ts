// $PluginCompiler TEW_Combat.js

import TEW from "../../_types/tew";
import Window_TacticsCommandBase from "./Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsCommand
//
// The window for selecting an actor's action on the tactics screen.

function Window_TacticsCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsCommand.IMAGE_CACHE_RID = 'battleCommand';
Window_TacticsCommand.TEXT_MAX_WIDTH = 150;
// TODO dedicated momentum icon: an existing icon is used as a placeholder
Window_TacticsCommand.ICON_NAMES = ['icon_battleCommand_move', 'icon_battleCommand_action', 'icon_battleCommand_run', 'icon_battleCommand_lastUsed', 'icon_battleCommand_wait'];

export default Window_TacticsCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsCommand.prototype.constructor = Window_TacticsCommand;

Window_TacticsCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

Window_TacticsCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this.addMoveCommand();
        this.addActionCommand();
        this.addMomentumCommand();
        this.addRecentCommand();
        this.addWaitCommand();
    }
};

Window_TacticsCommand.prototype.addMoveCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.move, TEW.COMBAT.SYSTEM.move, BattleManager.canMove());
};

Window_TacticsCommand.prototype.addActionCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.action, TEW.COMBAT.SYSTEM.action, true);
};

Window_TacticsCommand.prototype.addMomentumCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.momentum, TEW.COMBAT.SYSTEM.momentum, BattleManager.canUseMomentumAction());
};

// Last commands used by the actor
Window_TacticsCommand.prototype.addRecentCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.recent, TEW.COMBAT.SYSTEM.recent, this._actor.recentBattleCommands().length > 0);
};

Window_TacticsCommand.prototype.addWaitCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.wait, TEW.COMBAT.SYSTEM.wait, true);
};

Window_TacticsCommand.prototype.textMaxWidth = function() {
    return Window_TacticsCommand.TEXT_MAX_WIDTH;
};
Window_TacticsCommand.prototype.imageCacheRid = function() {
    return Window_TacticsCommand.IMAGE_CACHE_RID;
};
Window_TacticsCommand.prototype.icons = function() {
    return Window_TacticsCommand.ICON_NAMES;
};
