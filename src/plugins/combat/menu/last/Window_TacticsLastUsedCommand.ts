// $PluginCompiler TEW_Combat.js

import TEW from "../../../_types/tew";
import { BattleCommand } from "../../../_types/enum";
import { RecentBattleCommand } from "../../../_types/combat";
import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsLastUsedCommand
//
// The "Recent" window: last commands used by the actor (see Game_Actor.registerRecentBattleCommand).
// Commands that cannot be used right now (no momentum, no action point...) are grayed out.

function Window_TacticsLastUsedCommand() {
    this.initialize.apply(this, arguments);
}

Window_TacticsLastUsedCommand.IMAGE_CACHE_RID = 'battleLastUsedCommand';
Window_TacticsLastUsedCommand.TEXT_MAX_WIDTH = 200;
Window_TacticsLastUsedCommand.SYMBOL = 'recentCommand';
// Same icons as in the other battle menus
Window_TacticsLastUsedCommand.ICONS = {
    [BattleCommand.WALK]: 'icon_battleCommand_walk',
    [BattleCommand.RUN]: 'icon_battleCommand_run',
    [BattleCommand.CHARGE]: 'icon_battleCommand_charge',
    [BattleCommand.SWITCH_WEAPONS]: 'icon_battleCommand_switchWeapons',
    [BattleCommand.ATTACK]: 'icon_battleCommand_attack',
    [BattleCommand.RELOAD]: 'icon_battleCommand_attack',
    [BattleCommand.SPELL]: 'icon_battleCommand_spell',
    [BattleCommand.CHANNELLING]: 'icon_battleCommand_channelling',
    [BattleCommand.DEFEND]: 'icon_battleCommand_switchWeapons',
    [BattleCommand.MOMENTUM_TRANSFER]: 'icon_battleCommand_action',
    [BattleCommand.MOMENTUM_DISENGAGE]: 'icon_battleCommand_move',
    [BattleCommand.MOMENTUM_OFF_HAND_ATTACK]: 'icon_battleCommand_attack'
} as Record<BattleCommand, string>;

export default Window_TacticsLastUsedCommand.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsLastUsedCommand.prototype.constructor = Window_TacticsLastUsedCommand;

Window_TacticsLastUsedCommand.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

/**
 * Every command shares the same symbol, the recent command itself is the command's ext
 */
Window_TacticsLastUsedCommand.prototype.makeCommandList = function() {
    if (this._actor) {
        this._actor.recentBattleCommands().forEach((recentCommand: RecentBattleCommand) => {
            this.addIconCommand(
                this.recentCommandName(recentCommand),
                Window_TacticsLastUsedCommand.SYMBOL,
                BattleManager.canUseRecentCommand(recentCommand),
                recentCommand,
                Window_TacticsLastUsedCommand.ICONS[recentCommand.command]
            );
        });
    }
};

Window_TacticsLastUsedCommand.prototype.recentCommandName = function(recentCommand: RecentBattleCommand): string {
    switch (recentCommand.command) {
        case BattleCommand.WALK:
            return TEW.COMBAT.SYSTEM.moveWalk;
        case BattleCommand.RUN:
            return TEW.COMBAT.SYSTEM.moveRun;
        case BattleCommand.CHARGE:
            return TEW.COMBAT.SYSTEM.moveCharge;
        case BattleCommand.SWITCH_WEAPONS:
            return TEW.COMBAT.SYSTEM.moveSwitchWeapon;
        case BattleCommand.ATTACK:
            return TEW.COMBAT.SYSTEM.actionAttack;
        case BattleCommand.RELOAD:
            return TEW.COMBAT.SYSTEM.actionReload;
        case BattleCommand.SPELL:
            return TEW.DATABASE.SPELLS.SET[recentCommand.spellId]?.name || TEW.COMBAT.SYSTEM.actionSpell;
        case BattleCommand.CHANNELLING:
            return TEW.COMBAT.SYSTEM.actionChannelling;
        case BattleCommand.DEFEND:
            return TEW.COMBAT.SYSTEM.actionDefend;
        case BattleCommand.MOMENTUM_TRANSFER:
            return TEW.COMBAT.SYSTEM.momentumTransfer;
        case BattleCommand.MOMENTUM_DISENGAGE:
            return TEW.COMBAT.SYSTEM.momentumDisengage;
        case BattleCommand.MOMENTUM_OFF_HAND_ATTACK:
            return TEW.COMBAT.SYSTEM.momentumOffHandAttack;
        default:
            return '';
    }
};

Window_TacticsLastUsedCommand.prototype.select = function(index: number) {
    const changed = index >= 0 && index !== this.index();
    Window_Selectable.prototype.select.call(this, index);
    if (changed) {
        this.refresh();
        BattleManager.refreshMoveTiles();
    }
};

Window_TacticsLastUsedCommand.prototype.menuLevel = function() {
    return 1;
};
Window_TacticsLastUsedCommand.prototype.textMaxWidth = function() {
    return Window_TacticsLastUsedCommand.TEXT_MAX_WIDTH;
};
Window_TacticsLastUsedCommand.prototype.imageCacheRid = function() {
    return Window_TacticsLastUsedCommand.IMAGE_CACHE_RID;
};
Window_TacticsLastUsedCommand.prototype.icons = function() {
    return Object.keys(Window_TacticsLastUsedCommand.ICONS).map(command => Window_TacticsLastUsedCommand.ICONS[command]);
};
