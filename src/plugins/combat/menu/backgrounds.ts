// $PluginCompiler TEW_Combat.js 101
// Compiled after defining windows

import Window_TacticsCommandBase from "./Window_TacticsCommandBase";
import Window_BattleMessage from "./Window_BattleMessage";

// $StartCompilation

// Battle menus: a command line is LINE_HEIGHT tall, with BG_PADDING around the commands.
// Up to MAX_VISIBLE_LINES commands are displayed, more are scrolled.
Window_TacticsCommandBase.prototype.windowWidth = function() {
    return this.extendedWidth();
};
Window_TacticsCommandBase.prototype.windowHeight = function() {
    return this.visibleLines() * Window_TacticsCommandBase.LINE_HEIGHT + 2 * Window_TacticsCommandBase.BG_PADDING;
};
// Icon slot + text
Window_TacticsCommandBase.prototype.extendedWidth = function() {
    return Window_TacticsCommandBase.ICON_SLOT_WIDTH + this.textMaxWidth() + 2 * Window_TacticsCommandBase.BG_PADDING;
};

// Battle menus panels are drawn by Scene_Battle from this frame, stretched to each menu window (9-slice)
Window_TacticsCommandBase.FRAME_IMAGE = 'bg_battle_command1';
Window_TacticsCommandBase.FRAME_RECT = { x: 368, y: 467, width: 220, height: 244 };
Window_TacticsCommandBase.FRAME_BORDER = 13; // = BG_PADDING

Window_BattleMessage.prototype.backgroundImageName = function() {
    return 'bg_battleMessage';
};
Window_BattleMessage.prototype.windowWidth = function() {
    return 640;
};
Window_BattleMessage.prototype.windowHeight = function() {
    return 170;
};
