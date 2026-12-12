// $PluginCompiler TEW_Combat.js

import { BattleOption } from "../../../_types/enum";
import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_MoveCommand
//
// The window for selecting an actor's action on the tactics screen.

function Window_TacticsMoveCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsMoveCommand.IMAGE_CACHE_RID = 'battleMoveCommand';
Window_TacticsMoveCommand.TEXT_MAX_WIDTH = 150;
Window_TacticsMoveCommand.ICON_NAMES = ['icon_battleCommand_walk', 'icon_battleCommand_run', 'icon_battleCommand_charge', 'icon_battleCommand_switchWeapons'];

export default Window_TacticsMoveCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsMoveCommand.prototype.constructor = Window_TacticsMoveCommand;

// Move option previewed on the map for each command (see BattleManager.previewMoveOption)
Window_TacticsMoveCommand.PREVIEWED_OPTIONS = [BattleOption.WALK, BattleOption.RUN, BattleOption.CHARGE, BattleOption.SWITCH_WEAPONS];

Window_TacticsMoveCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

Window_TacticsMoveCommand.prototype.setActor = function(actor) {
    this._actor = actor;
    this.refresh();
    this.selectLast();
    this.activate();
    this.open();
};

// TODO remove actor ?
Window_TacticsMoveCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this.addWalkCommand();
        this.addRunCommand();
        this.addChargeCommand();
        this.addSwitchWeaponCommand();
    }
};

Window_TacticsMoveCommand.prototype.addWalkCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.moveWalk, TEW.COMBAT.SYSTEM.moveWalk, BattleManager.canMove());
};

Window_TacticsMoveCommand.prototype.addRunCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.moveRun, TEW.COMBAT.SYSTEM.moveRun, BattleManager.canRun());
};

Window_TacticsMoveCommand.prototype.addChargeCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.moveCharge, TEW.COMBAT.SYSTEM.moveCharge, BattleManager.canRun());
};

Window_TacticsMoveCommand.prototype.addSwitchWeaponCommand = function() {
    this.addCommand(TEW.COMBAT.SYSTEM.moveSwitchWeapon, TEW.COMBAT.SYSTEM.moveSwitchWeapon, BattleManager.canSwitchWeapons());
};

Window_TacticsMoveCommand.prototype.select = function(index: number) {
    Window_TacticsCommandBase.prototype.select.call(this, index);
    const option = Window_TacticsMoveCommand.PREVIEWED_OPTIONS[this._index];
    if (option !== undefined) {
        BattleManager.previewMoveOption(option);
    }
};

Window_TacticsMoveCommand.prototype.menuLevel = function() {
    return 1;
};
Window_TacticsMoveCommand.prototype.textMaxWidth = function() {
    return Window_TacticsMoveCommand.TEXT_MAX_WIDTH;
};
Window_TacticsMoveCommand.prototype.imageCacheRid = function() {
    return Window_TacticsMoveCommand.IMAGE_CACHE_RID;
};
Window_TacticsMoveCommand.prototype.icons = function() {
    return Window_TacticsMoveCommand.ICON_NAMES;
};
