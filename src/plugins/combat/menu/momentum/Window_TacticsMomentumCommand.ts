// $PluginCompiler TEW_Combat.js

import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsMomentumCommand
//
// The window for selecting a free action paid with momentum on the tactics screen.

function Window_TacticsMomentumCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsMomentumCommand.IMAGE_CACHE_RID = 'battleMomentumCommand';
Window_TacticsMomentumCommand.TEXT_MAX_WIDTH = 150;
// TODO dedicated momentum icons: existing icons are used as placeholders
Window_TacticsMomentumCommand.ICON_NAMES = ['icon_battleCommand_action', 'icon_battleCommand_move', 'icon_battleCommand_attack'];

export default Window_TacticsMomentumCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsMomentumCommand.prototype.constructor = Window_TacticsMomentumCommand;

Window_TacticsMomentumCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

Window_TacticsMomentumCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this.addCommand(TEW.COMBAT.SYSTEM.momentumTransfer, TEW.COMBAT.SYSTEM.momentumTransfer, BattleManager.canTransferMomentum());
        this.addCommand(TEW.COMBAT.SYSTEM.momentumDisengage, TEW.COMBAT.SYSTEM.momentumDisengage, BattleManager.canDisengageWithMomentum());
        this.addCommand(TEW.COMBAT.SYSTEM.momentumOffHandAttack, TEW.COMBAT.SYSTEM.momentumOffHandAttack, BattleManager.canMomentumAttack());
    }
};

Window_TacticsMomentumCommand.prototype.menuLevel = function() {
    return 1;
};
Window_TacticsMomentumCommand.prototype.textMaxWidth = function() {
    return Window_TacticsMomentumCommand.TEXT_MAX_WIDTH;
};
Window_TacticsMomentumCommand.prototype.imageCacheRid = function() {
    return Window_TacticsMomentumCommand.IMAGE_CACHE_RID;
};
Window_TacticsMomentumCommand.prototype.icons = function() {
    return Window_TacticsMomentumCommand.ICON_NAMES;
};
