// $PluginCompiler TEW_Combat.js 10

import { Bitmap } from "../../../rmmv/core/Bitmap";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsCommandBase
//
// The window for selecting an actor's action on the tactics screen.

function Window_TacticsCommandBase() {
    this.initialize.apply(this, arguments);
}

Window_TacticsCommandBase.TEXT_COLOR = "#b7b7b7";
Window_TacticsCommandBase.SELECTED_TEXT_COLOR = "#f0f0f0";
Window_TacticsCommandBase.COLLAPSED_WIDTH = 66;
Window_TacticsCommandBase.STATE_COLLAPSED = 'collapsed';
Window_TacticsCommandBase.STATE_EXTENDED = 'extended';
Window_TacticsCommandBase.LINE_HEIGHT = 40;
Window_TacticsCommandBase.ICON_SLOT_WIDTH = 40;
Window_TacticsCommandBase.FONT_SIZE = 28;
Window_TacticsCommandBase.BG_PADDING = 13;
Window_TacticsCommandBase.ICON_OFFSET = 2; // Icons are 36px wide in a 40px slot
Window_TacticsCommandBase.MAX_VISIBLE_LINES = 5; // More commands are scrolled
// Menus are anchored at the bottom of the screen, each sub-menu at the right of its collapsed parent menus
Window_TacticsCommandBase.MENU_X = 368;
Window_TacticsCommandBase.MENU_BOTTOM = 711;
Window_TacticsCommandBase.MENU_GAP = 4;

export default Window_TacticsCommandBase.prototype = Object.create(Window_ActorCommand.prototype);
Window_TacticsCommandBase.prototype.constructor = Window_TacticsCommandBase;

Window_TacticsCommandBase.prototype.initialize = function() {
    Window_Command.prototype.initialize.call(this, this.xPos(), this.yPos());
    this.openness = 0;
    this.deactivate();
    this._actor = null;
    
    this._state = Window_TacticsCommandBase.STATE_EXTENDED;

    this.windowskin = ImageManager.loadSystem('battleCommandWindowSkin');
    this._imagesReady = false;
    this.loadIcons();
};

Window_TacticsCommandBase.prototype.loadIcons = function() {
    this.icons().forEach((icon: string) => {
        ImageManager.reserveSystem(icon, 0, this.imageCacheRid());
        ImageManager.reserveSystem(icon + '_selected', 0, this.imageCacheRid());
    });
    const readyCheck = resolve => {
        if (ImageManager.isReady()) {
            resolve();
        } else {
            setTimeout(() => readyCheck(resolve), 100);
        }
    };
    new Promise(readyCheck).then(() => {
        this._imagesReady = true;
        this.refresh();
    });
};

Window_TacticsCommandBase.prototype.setActor = function(actor) {
    this._actor = actor;
    this.refresh();
    // refresh call clear and make command !
    // don't need to call these methods
    // this.clearCommand();
    // this.makeCommand();
    this.selectLast();
    this.activate();
    this.open();
};

/**
 * The window is resized to its commands (up to MAX_VISIBLE_LINES) and stays anchored at the bottom of the screen
 */
Window_TacticsCommandBase.prototype.refresh = function() {
    if (this._actor && this._imagesReady) {
        this.clearCommandList();
        this.makeCommandList();
        this.move(this.xPos(), this.yPos(), this.width, this.windowHeight());
        this.createContents();
        Window_Selectable.prototype.refresh.call(this);
    }
};

Window_TacticsCommandBase.prototype.visibleLines = function() {
    const commandCount = this._list ? this.maxItems() : 0; // No command list before Window_Command.initialize
    return Math.min(Math.max(commandCount, 1), Window_TacticsCommandBase.MAX_VISIBLE_LINES);
};

/**
 * Commands can carry their own icon: a system image name (icon) or an IconSet index (iconIndex).
 * Otherwise icons() gives one system image name per command index.
 */
Window_TacticsCommandBase.prototype.addIconCommand = function(name: string, symbol: string, enabled = true, ext = null, icon?: string, iconIndex?: number) {
    this._list.push({ name, symbol, enabled, ext, icon, iconIndex });
};

Window_TacticsCommandBase.prototype.commandIcon = function(index: number): string {
    const command = this._list[index];
    return (command && command.icon) || this.icons()[index];
};

Window_TacticsCommandBase.prototype.commandIconIndex = function(index: number): number {
    const command = this._list[index];
    return command ? command.iconIndex : undefined;
};

Window_TacticsCommandBase.prototype.drawAllItems = function() {
    this.contents.fontSize = Window_TacticsCommandBase.FONT_SIZE;
    Window_ActorCommand.prototype.drawAllItems.call(this);
    this.contents.fontSize = this.standardFontSize();
    this.resetTextColor();
};

Window_TacticsCommandBase.prototype.drawItem = function(index: number) {
    const y = this.itemRect(index).y;
    const isSelected = this._index === index;

    // Disabled commands are grayed out
    this.changePaintOpacity(this.isCommandEnabled(index));

    const iconIndex = this.commandIconIndex(index);
    let iconName = this.commandIcon(index);
    if (iconIndex !== undefined) {
        this.drawIcon(iconIndex, Window_TacticsCommandBase.ICON_OFFSET + 2, y + Window_TacticsCommandBase.ICON_OFFSET + 2);
    } else if (iconName) {
        if (isSelected) {
            iconName += '_selected';
        }
        // TODO inefficient
        const bitmap: Bitmap = ImageManager.loadSystem(iconName);
        if (bitmap.isReady()) {
            this.contents.blt(bitmap, 0, 0, bitmap.width, bitmap.height,
                Window_TacticsCommandBase.ICON_OFFSET, y + Window_TacticsCommandBase.ICON_OFFSET);
        } else {
            bitmap.addLoadListener(() => this.refresh());
        }
    }

    // Extended view
    if (this._state === Window_TacticsCommandBase.STATE_EXTENDED) {
        this.changeTextColor(isSelected ? Window_TacticsCommandBase.SELECTED_TEXT_COLOR : Window_TacticsCommandBase.TEXT_COLOR);
        this.drawText(this.commandName(index),
            Window_TacticsCommandBase.ICON_SLOT_WIDTH,
            y, this.textMaxWidth()
        );
    }

    this.changePaintOpacity(true);
};

Window_TacticsCommandBase.prototype.itemHeight = function() {
    return Window_TacticsCommandBase.LINE_HEIGHT;
};

Window_TacticsCommandBase.prototype.itemRect = function(index: number) {
    return new Rectangle(
        0, index * Window_TacticsCommandBase.LINE_HEIGHT - this._scrollY,
        Window_TacticsCommandBase.ICON_SLOT_WIDTH + this.textMaxWidth(), Window_TacticsCommandBase.LINE_HEIGHT
    );
};

Window_TacticsCommandBase.prototype.itemRectForText = function(index: number) {
    return this.itemRect(index);
};

Window_TacticsCommandBase.prototype.select = function(index: number) {
    const changed = index >= 0 && index !== this.index();
    Window_Selectable.prototype.select.call(this, index);
    if (changed) {
        this.refresh();
    }
};

Window_TacticsCommandBase.prototype.collapse = function() {
    if (this._state == Window_TacticsCommandBase.STATE_EXTENDED) {
        this._state = Window_TacticsCommandBase.STATE_COLLAPSED;
        this.width = Window_TacticsCommandBase.COLLAPSED_WIDTH;
        this.refresh();
    }
};

Window_TacticsCommandBase.prototype.extend = function() {
    if (this._state == Window_TacticsCommandBase.STATE_COLLAPSED) {
        this._state = Window_TacticsCommandBase.STATE_EXTENDED;
        this.width = this.extendedWidth();
        this.refresh();
    }
};

// Legacy command list
// Window_TacticsCommandBase.prototype.makeCommandList = function() {
//     if (this._actor) {
//         this.addActionCommand();
//         this.addAttackCommand();
//         this.addSkillCommands();
//         if (this._actor.canGuard()) {
//             this.addGuardCommand();
//         } else {
//             this.addWaitCommand();
//         }
//         this.addItemCommand();
//     }
// };

// Event-defined actions
// Window_TacticsCommandBase.prototype.addActionCommand = function() {
//     this._actor.checkEventTriggerThere();
//     this._actor.actionsButton().forEach(function(eventId) {
//         var event = $gameMap.event(eventId);
//         this.addCommand(event.name(), 'event');
//     }, this);
// };

Window_TacticsCommandBase.prototype.horizontalBorderPadding = () => Window_TacticsCommandBase.BG_PADDING;
Window_TacticsCommandBase.prototype.verticalBorderPadding = () => Window_TacticsCommandBase.BG_PADDING;

// Disable cursor graphics
// Window_TacticsCommandBase.prototype.updateCursor = function() {
//     this.setCursorRect(0, 0, 0, 0);
// };

// Disable cursor blinking
Window_TacticsCommandBase.prototype._updateCursor = function() {
};

Window_TacticsCommandBase.prototype.close = function() {
    ImageManager.releaseReservation(this.imageCacheRid());
    Window_ActorCommand.prototype.close.call(this);
};

/**
 * Depth in the battle menus: 0 for the main menu, 1 for its sub-menus...
 */
Window_TacticsCommandBase.prototype.menuLevel = function() {
    return 0;
};
Window_TacticsCommandBase.prototype.xPos = function() {
    return Window_TacticsCommandBase.MENU_X
        + this.menuLevel() * (Window_TacticsCommandBase.COLLAPSED_WIDTH + Window_TacticsCommandBase.MENU_GAP);
};
Window_TacticsCommandBase.prototype.yPos = function() {
    return Window_TacticsCommandBase.MENU_BOTTOM - this.windowHeight();
};
Window_TacticsCommandBase.prototype.textMaxWidth = function() {
    return 0;
};
Window_TacticsCommandBase.prototype.imageCacheRid = function() {
    return '';
};
Window_TacticsCommandBase.prototype.icons = function() {
    return [];
};
