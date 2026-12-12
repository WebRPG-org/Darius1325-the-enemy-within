// $PluginCompiler TEW_Combat.js 101

import Spriteset_Tactics from "../sprite/Spriteset_Tactics";
import Window_TacticsStatus from "./Window_TacticsStatus";
import Window_TacticsCommand from "./Window_TacticsCommand";
import Window_TacticsCommandBase from "./Window_TacticsCommandBase";
import Window_TacticsMoveCommand from "./move/Window_TacticsMoveCommand";
import Window_TacticsActionCommand from "./action/Window_TacticsActionCommand";
import Window_TacticsWeaponList from "./weapons/Window_TacticsWeaponList";
import Window_TacticsLastUsedCommand from "./last/Window_TacticsLastUsedCommand";
import { BattleCommand, BattleOption } from "../../_types/enum";
import { RecentBattleCommand } from "../../_types/combat";
import { RangedWeapon } from "../../_types/rangedWeapon";
import { Sprite } from "../../../rmmv/core/Sprite";
import { Bitmap } from "../../../rmmv/core/Bitmap";
import Window_TurnOrder from "./Window_TurnOrder";
import Window_TacticsSpellCommand from "./spell/Window_TacticsSpellCommand";
import Window_TacticsSpellList from "./spell/Window_TacticsSpellList";
import Window_TacticsMomentumCommand from "./momentum/Window_TacticsMomentumCommand";
import { MomentumAction } from "../game/BattleManager_Momentum";
import Window_BattleMessage from "./Window_BattleMessage";

// $StartCompilation

//-----------------------------------------------------------------------------
// Scene_Battle
//
// The scene class of the tactics screen.

function Scene_Battle() {
    this.initialize.apply(this, arguments);
}

Scene_Battle.prototype = Object.create(Scene_Base.prototype);
Scene_Battle.prototype.constructor = Scene_Battle;

Scene_Battle.prototype.initialize = function() {
    Scene_Base.prototype.initialize.call(this);
};

Scene_Battle.prototype.create = function() {
    Scene_Base.prototype.create.call(this);
    this.createDisplayObjects();
};

Scene_Battle.prototype.createDisplayObjects = function() {
    this.createSpriteset();
    this.createWindowLayer();
    this.createBackground();
    this.createAllWindows();
    BattleManager.setMessageWindow(this._messageWindow);
    BattleManager.setCommandWindow(this._tacticsCommandWindow);
    BattleManager.setActorWindow(this._actorWindow);
    BattleManager.setEnemyWindow(this._enemyWindow);
    BattleManager.setSpriteset(this._spriteset);
};

Scene_Battle.prototype.createSpriteset = function() {
    this._spriteset = new Spriteset_Tactics();
    this.addChild(this._spriteset);
};

/**
 * Battle menus panels, drawn under the window layer (see updateBackground)
 */
Scene_Battle.prototype.createBackground = function() {
    this._menuFrame = ImageManager.loadSystem(Window_TacticsCommandBase.FRAME_IMAGE);
    this._background = new Sprite(new Bitmap(Graphics.boxWidth, Graphics.boxHeight));
    this._backgroundSignature = '';
    this.addChildAt(this._background, this.getChildIndex(this._windowLayer));
};

/**
 * Draw a panel behind every open battle menu, following the windows' size, position and opening animation.
 * Only redrawn when a panel changes.
 */
Scene_Battle.prototype.updateBackground = function() {
    if (!this._background || !this._menuFrame.isReady()) {
        return;
    }
    const panels = this._commandWindows
        .filter((window: any) => window.visible && window.openness > 0)
        .map((window: any) => {
            const height = Math.floor(window.height * window.openness / 255);
            return { x: window.x, y: window.y + Math.floor((window.height - height) / 2), width: window.width, height };
        });
    const signature = JSON.stringify(panels);
    if (signature !== this._backgroundSignature) {
        this._backgroundSignature = signature;
        const bitmap: Bitmap = this._background.bitmap;
        bitmap.clear();
        panels.forEach(panel => this.drawMenuPanel(bitmap, panel));
    }
};

/**
 * 9-slice of the menu frame: corners are kept, borders and center are stretched
 */
Scene_Battle.prototype.drawMenuPanel = function(bitmap: Bitmap, panel: { x: number, y: number, width: number, height: number }) {
    const source = Window_TacticsCommandBase.FRAME_RECT;
    const border = Window_TacticsCommandBase.FRAME_BORDER;
    const destBorder = Math.min(border, Math.floor(panel.width / 2), Math.floor(panel.height / 2));
    const sourceX = [source.x, source.x + border, source.x + source.width - border];
    const sourceY = [source.y, source.y + border, source.y + source.height - border];
    const sourceWidth = [border, source.width - 2 * border, border];
    const sourceHeight = [border, source.height - 2 * border, border];
    const destX = [panel.x, panel.x + destBorder, panel.x + panel.width - destBorder];
    const destY = [panel.y, panel.y + destBorder, panel.y + panel.height - destBorder];
    const destWidth = [destBorder, panel.width - 2 * destBorder, destBorder];
    const destHeight = [destBorder, panel.height - 2 * destBorder, destBorder];
    for (let column = 0; column < 3; column++) {
        for (let row = 0; row < 3; row++) {
            if (destWidth[column] > 0 && destHeight[row] > 0) {
                bitmap.blt(this._menuFrame,
                    sourceX[column], sourceY[row], sourceWidth[column], sourceHeight[row],
                    destX[column], destY[row], destWidth[column], destHeight[row]);
            }
        }
    }
};

Scene_Battle.prototype.createAllWindows = function() {
    this.createLogWindow();
    this.createUnitWindow();
    this.createActorCommandWindow();
    this.createMessageWindow();

    this.createMoveCommandWindow();
    this.createActionCommandWindow();
    this.createMomentumCommandWindow();
    this.createRecentCommandWindow();

    this.createWeaponListWindow();

    this.createSpellCommandWindow();
    this.createSpellListWindow();

    this.createTurnOrderWindow();

    // Battle menus, from the main menu to the deepest sub-menus
    this._commandWindows = [
        this._tacticsCommandWindow,
        this._moveCommandWindow,
        this._actionCommandWindow,
        this._momentumCommandWindow,
        this._recentCommandWindow,
        this._weaponListWindow,
        this._spellCommandWindow,
        this._spellListWindow
    ];
};

Scene_Battle.prototype.createLogWindow = function() {
    // this._logWindow = new Window_BattleLog();
    // this.addWindow(this._logWindow);
};

Scene_Battle.prototype.createUnitWindow = function() {
    this.createActorWindow();
    this.createEnemyWindow();
};

Scene_Battle.prototype.createActorWindow = function() {
    var sx = 32;
    this._actorWindow = new Window_TacticsStatus();
    this._actorWindow.x = Graphics.boxWidth / 2 + sx;
    this.addWindow(this._actorWindow);
};

Scene_Battle.prototype.createEnemyWindow = function() {
    var sx = 32;
    this._enemyWindow = new Window_TacticsStatus();
    this._enemyWindow.x = Graphics.boxWidth / 2 - this._enemyWindow.width - sx;
    this.addWindow(this._enemyWindow);
};

Scene_Battle.prototype.createActorCommandWindow = function() {
    this._tacticsCommandWindow = new Window_TacticsCommand();
    this._tacticsCommandWindow.setHandler(TEW.COMBAT.SYSTEM.move, this.commandMove.bind(this));
    this._tacticsCommandWindow.setHandler(TEW.COMBAT.SYSTEM.action, this.commandAction.bind(this));
    this._tacticsCommandWindow.setHandler(TEW.COMBAT.SYSTEM.momentum, this.commandMomentum.bind(this));
    this._tacticsCommandWindow.setHandler(TEW.COMBAT.SYSTEM.recent, this.commandRecent.bind(this));
    this._tacticsCommandWindow.setHandler(TEW.COMBAT.SYSTEM.wait, this.commandWait.bind(this));
    this.addWindow(this._tacticsCommandWindow);
};

Scene_Battle.prototype.createMessageWindow = function() {
    this._messageWindow = new Window_BattleMessage();
    this.addWindow(this._messageWindow);
};

Scene_Battle.prototype.createMoveCommandWindow = function() {
    this._moveCommandWindow = new Window_TacticsMoveCommand();
    this._moveCommandWindow.setHandler(TEW.COMBAT.SYSTEM.moveWalk, this.commandWalk.bind(this));
    this._moveCommandWindow.setHandler(TEW.COMBAT.SYSTEM.moveRun, this.commandRun.bind(this));
    this._moveCommandWindow.setHandler(TEW.COMBAT.SYSTEM.moveCharge, this.commandCharge.bind(this));
    this._moveCommandWindow.setHandler(TEW.COMBAT.SYSTEM.moveSwitchWeapon, () => this.commandSwitchWeapon(this._moveCommandWindow));
    this._moveCommandWindow.setHandler('cancel', () => {
        $gameMap.clearTiles();
        BattleManager.previewMoveOption(BattleOption.WALK);
        $gameMap.clearTiles();
        this.closeSubMenu(this._moveCommandWindow);
    });
    this.addWindow(this._moveCommandWindow);
};

Scene_Battle.prototype.createActionCommandWindow = function() {
    this._actionCommandWindow = new Window_TacticsActionCommand();
    this._actionCommandWindow.setHandler(TEW.COMBAT.SYSTEM.actionAttack, this.commandAttack.bind(this));
    this._actionCommandWindow.setHandler(TEW.COMBAT.SYSTEM.actionReload, this.commandReload.bind(this));
    this._actionCommandWindow.setHandler(TEW.COMBAT.SYSTEM.actionSpell, this.commandSpell.bind(this));
    // Skills and Use item: TODO, the commands are disabled for now
    this._actionCommandWindow.setHandler(TEW.COMBAT.SYSTEM.actionDefend, this.commandDefend.bind(this));
    this._actionCommandWindow.setHandler('cancel', () => {
        $gameMap.clearTiles();
        this.closeSubMenu(this._actionCommandWindow);
    });
    this.addWindow(this._actionCommandWindow);
};

Scene_Battle.prototype.createMomentumCommandWindow = function() {
    this._momentumCommandWindow = new Window_TacticsMomentumCommand();
    this._momentumCommandWindow.setHandler(TEW.COMBAT.SYSTEM.momentumTransfer, this.commandMomentumTransfer.bind(this));
    this._momentumCommandWindow.setHandler(TEW.COMBAT.SYSTEM.momentumOffHandAttack, this.commandMomentumOffHandAttack.bind(this));
    // Disengage: TODO, the command is disabled for now
    this._momentumCommandWindow.setHandler('cancel', () => {
        $gameMap.clearTiles();
        this.closeSubMenu(this._momentumCommandWindow);
    });
    this.addWindow(this._momentumCommandWindow);
};

Scene_Battle.prototype.createRecentCommandWindow = function() {
    this._recentCommandWindow = new Window_TacticsLastUsedCommand();
    this._recentCommandWindow.setHandler(Window_TacticsLastUsedCommand.SYMBOL, this.commandRecentEntry.bind(this));
    this._recentCommandWindow.setHandler('cancel', () => {
        $gameMap.clearTiles();
        this.closeSubMenu(this._recentCommandWindow);
    });
    this.addWindow(this._recentCommandWindow);
};

Scene_Battle.prototype.createWeaponListWindow = function() {
    this._weaponListWindow = new Window_TacticsWeaponList();
    this._weaponListWindow.setHandler(Window_TacticsWeaponList.SYMBOL, this.onWeaponOk.bind(this));
    this._weaponListWindow.setHandler('cancel', () => this.closeSubMenu(this._weaponListWindow));
    this.addWindow(this._weaponListWindow);
};

Scene_Battle.prototype.createSpellCommandWindow = function() {
    this._spellCommandWindow = new Window_TacticsSpellCommand();
    this._spellCommandWindow.setHandler(TEW.COMBAT.SYSTEM.actionChannelling, this.commandChannelling.bind(this));
    this._spellCommandWindow.setHandler(Window_TacticsSpellCommand.DOMAIN_SYMBOL, this.commandSpellDomain.bind(this));
    this._spellCommandWindow.setHandler('cancel', () => this.closeSubMenu(this._spellCommandWindow));
    this.addWindow(this._spellCommandWindow);
};

Scene_Battle.prototype.createSpellListWindow = function() {
    this._spellListWindow = new Window_TacticsSpellList();
    this._spellListWindow.setHandler(Window_TacticsSpellList.SYMBOL, this.onSpellOk.bind(this));
    this._spellListWindow.setHandler('cancel', () => this.closeSubMenu(this._spellListWindow));
    this.addWindow(this._spellListWindow);
};

Scene_Battle.prototype.createTurnOrderWindow = function() {
    this._turnOrderWindow = new Window_TurnOrder();
    this._turnOrderWindow.deactivate();
    this._turnOrderWindow.show();
    this.addWindow(this._turnOrderWindow);
};

// ----------------------
// Battle menus navigation
// ----------------------

/**
 * Open a sub-menu at the right of its collapsed parent menu. Cancelling the sub-menu goes back to that parent.
 */
Scene_Battle.prototype.openSubMenu = function(parent, subMenu) {
    subMenu._parentMenu = parent;
    parent.deactivate();
    parent.collapse();
    subMenu.extend();
    subMenu.setActor(BattleManager.actor());
    subMenu.show();
};

Scene_Battle.prototype.closeSubMenu = function(subMenu) {
    const parent = subMenu._parentMenu || this._tacticsCommandWindow;
    subMenu.deactivate();
    subMenu.close();
    parent.extend();
    parent.refresh();
    parent.activate();
    if (parent === this._tacticsCommandWindow) {
        this._actorWindow.show();
    }
};

Scene_Battle.prototype.start = function() {
    $gameSwitches.setValue(TEW.COMBAT.SYSTEM.battleStartId, true);
    $gamePlayer.setThrough(true);
    Scene_Base.prototype.start.call(this);
    BattleManager.startBattle();
    this.startFadeIn(this.slowFadeSpeed(), false);
    this.loadFaceset();
};

Scene_Battle.prototype.loadFaceset = function() {
    this.loadFacesetActor();
    this.loadFacesetEnemy();
};

Scene_Battle.prototype.loadFacesetActor = function() {
    $gamePartyTs.members().forEach(function(member) {
        ImageManager.loadFace(member.faceName());
    });
};

Scene_Battle.prototype.loadFacesetEnemy = function() {
    $gameTroopTs.members().forEach(function(member) {
        ImageManager.loadEnemy(member.battlerName());
    });
};

Scene_Battle.prototype.update = function() {
    this.updateDestination();
    this.updateBackground();
    var active = this.isActive();
    $gameMap.update(active);
    $gameTimer.update(active);
    if (active && !this.isBusy()) {
        this.updateBattleProcess();
    }
    $gameSelector.update();
    $gameScreen.update();
    Scene_Base.prototype.update.call(this);
};

Scene_Battle.prototype.updateDestination = function() {
    if (this.isMapTouchOk()) {
        this.processMapTouch();
    }
};

Scene_Battle.prototype.isMapTouchOk = function() {
    return this.isActive() && BattleManager.isActive() && !this.isAnyInputWindowActive();
};

Scene_Battle.prototype.processMapTouch = function() {
    if (TouchInput.isTriggered()) {
        var x = $gameMap.canvasToMapX(TouchInput.x);
        var y = $gameMap.canvasToMapY(TouchInput.y);
        $gameSelector.moveTo(x, y);
    }
};

Scene_Battle.prototype.updateBattleProcess = function() {
    if (!this.isAnyInputWindowActive() || BattleManager.isBattleEnd()) {
        $gameSelector.updateMoveByInput();
        if (BattleManager.isInputting() && !$gameMap.isEventRunning() && !$gameMessage.isBusy()) {
            this.startActorCommandSelection();
        }
        BattleManager.update();
    }
};

Scene_Battle.prototype.isBusy = function() {
    return ((this._messageWindow && this._messageWindow.isClosing()) ||
        Scene_Base.prototype.isBusy.call(this) || $gameSelector.isBusy());
};

Scene_Battle.prototype.isAnyInputWindowActive = function() {
    return this._commandWindows.some((window: any) => window.active);
};

Scene_Battle.prototype.startActorCommandSelection = function() {
    this._actorWindow.show();
    this._tacticsCommandWindow.extend();
    this._tacticsCommandWindow.setActor(BattleManager.actor());
};

/**
 * Open a sub-menu of the main battle menu
 */
Scene_Battle.prototype.openMainSubMenu = function(subMenu) {
    this._actorWindow.hide();
    this.openSubMenu(this._tacticsCommandWindow, subMenu);
    $gameSelector.performTransfer(BattleManager._subject.x, BattleManager._subject.y);
    BattleManager.refreshMoveTiles();
};

Scene_Battle.prototype.commandMove = function() {
    this.openMainSubMenu(this._moveCommandWindow);
};

// Move and action points are spent when the decision is executed, so cancelling a target selection costs nothing
Scene_Battle.prototype.commandWalk = function() {
    if (BattleManager.canMove() || BattleManager.canAct()) {
        this.startTargetting({ option: BattleOption.WALK });
    } else {
        SoundManager.playBuzzer();
    }
};

Scene_Battle.prototype.commandRun = function() {
    if (BattleManager.canRun()) {
        this.startTargetting({ option: BattleOption.RUN });
    } else {
        SoundManager.playBuzzer();
    }
};

Scene_Battle.prototype.commandCharge = function() {
    if (BattleManager.canRun()) {
        // TODO account for critical failure
        this.startTargetting({ option: BattleOption.CHARGE });
    } else {
        SoundManager.playBuzzer();
    }
};

/**
 * Close the command windows and let the player select a target for the decision on the map.
 * Modifiers are passed to the decision's Game_Action (e.g. { momentumAction } for a free action paid with momentum)
 */
Scene_Battle.prototype.startTargetting = function(decision: { option: BattleOption, weapon?: any, spell?: any }, modifiers = {}) {
    this.closeCommandWindows();
    BattleManager.startTargetting(decision, modifiers);
};

Scene_Battle.prototype.closeCommandWindows = function() {
    this._commandWindows.forEach((window: any) => {
        window.close();
        window.deactivate();
    });
};

/**
 * Weapons list, opened from the Move menu or the Recent menu
 */
Scene_Battle.prototype.commandSwitchWeapon = function(parent) {
    if (BattleManager.canSwitchWeapons()) {
        this.openSubMenu(parent, this._weaponListWindow);
    } else {
        SoundManager.playBuzzer();
        parent.activate();
    }
};

/**
 * A move point (or an action point) is spent only when the weapon is actually equipped (see Game_Action.applySwitchWeapons)
 */
Scene_Battle.prototype.onWeaponOk = function() {
    const weapon = this._weaponListWindow.currentExt();
    this.closeCommandWindows();
    BattleManager.executeDecision({ initiator: BattleManager.actor(), option: BattleOption.SWITCH_WEAPONS, target: undefined, weapon });
};

Scene_Battle.prototype.commandWait = function() {
    this.closeCommandWindows();
    BattleManager.executeDecision({ initiator: BattleManager.actor(), option: BattleOption.WAIT, target: undefined });
};

Scene_Battle.prototype.commandAction = function() {
    this.openMainSubMenu(this._actionCommandWindow);
};

/**
 * Attack with the main hand weapon. An empty reloadable weapon has to be reloaded first.
 */
Scene_Battle.prototype.commandAttack = function() {
    const actor = BattleManager.actor();
    if (actor.needsReload()) {
        this.commandReload();
        return;
    }
    const equipped = actor.equippedWeapon();
    const rangedWeapon = TEW.DATABASE.WEAPONS.RANGED_SET[equipped.id];
    this.startTargetting({
        option: rangedWeapon ? BattleOption.RANGED_ATTACK : BattleOption.MELEE_ATTACK,
        weapon: rangedWeapon || TEW.DATABASE.WEAPONS.MELEE_SET[equipped.id]
    });
};

/**
 * Reload the main hand weapon. Without ammunition, a message is displayed and nothing is spent.
 */
Scene_Battle.prototype.commandReload = function() {
    const actor = BattleManager.actor();
    const weapon: RangedWeapon = actor.reloadableWeapon();
    this.closeCommandWindows();
    if (!weapon) {
        return;
    }
    if (!actor.hasAmmoFor(weapon)) {
        // The battle menu opens again once the message is closed
        SoundManager.playBuzzer();
        BattleManager.displayMessage(TEW.COMBAT.SYSTEM.reloadNoAmmoMessage.format(actor.name(), weapon.name));
        return;
    }
    BattleManager.executeDecision({ initiator: actor, option: BattleOption.RELOAD, target: undefined, weapon });
};

/**
 * TODO defensive effect, only spends an action point for now
 */
Scene_Battle.prototype.commandDefend = function() {
    this.closeCommandWindows();
    BattleManager.executeDecision({ initiator: BattleManager.actor(), option: BattleOption.DEFEND, target: undefined });
};

/**
 * Spells menu: Channelling and the caster's spell domains
 */
Scene_Battle.prototype.commandSpell = function() {
    this.openSubMenu(this._actionCommandWindow, this._spellCommandWindow);
};

Scene_Battle.prototype.commandSpellDomain = function() {
    this._spellListWindow.setDomainGroup(this._spellCommandWindow.currentExt());
    this.openSubMenu(this._spellCommandWindow, this._spellListWindow);
};

Scene_Battle.prototype.commandChannelling = function() {
    this.closeCommandWindows();
    BattleManager.executeDecision({ initiator: BattleManager.actor(), option: BattleOption.CHANNELLING, target: undefined });
};

Scene_Battle.prototype.commandMomentum = function() {
    this.openMainSubMenu(this._momentumCommandWindow);
};

/**
 * Free action: lose momentum to grant it to an ally on a successful Leadership test
 */
Scene_Battle.prototype.commandMomentumTransfer = function() {
    this.startTargetting({ option: BattleOption.MOMENTUM_TRANSFER });
};

/**
 * Free action: lose momentum to attack with the off-hand weapon (or bare fists), once per turn
 */
Scene_Battle.prototype.commandMomentumOffHandAttack = function() {
    this.startTargetting(
        { option: BattleOption.MELEE_ATTACK, weapon: BattleManager.actor().offHandWeapon() },
        { momentumAction: MomentumAction.OFF_HAND_ATTACK }
    );
};

Scene_Battle.prototype.onSpellOk = function() {
    this.castSpell(this._spellListWindow.currentExt());
};

Scene_Battle.prototype.castSpell = function(spellId: string) {
    BattleManager.actor().setLastSpell(spellId);
    this.startTargetting({ option: BattleOption.USE_SPELL, spell: TEW.DATABASE.SPELLS.SET[spellId] });
};

// ----------------------
// Recent menu
// ----------------------

Scene_Battle.prototype.commandRecent = function() {
    this.openMainSubMenu(this._recentCommandWindow);
};

/**
 * Use a recent command again, as if it was chosen in its own menu
 */
Scene_Battle.prototype.commandRecentEntry = function() {
    const recentCommand: RecentBattleCommand = this._recentCommandWindow.currentExt();
    switch (recentCommand.command) {
        case BattleCommand.WALK:
            this.commandWalk();
            break;
        case BattleCommand.RUN:
            this.commandRun();
            break;
        case BattleCommand.CHARGE:
            this.commandCharge();
            break;
        case BattleCommand.SWITCH_WEAPONS:
            this.commandSwitchWeapon(this._recentCommandWindow);
            break;
        case BattleCommand.ATTACK:
            this.commandAttack();
            break;
        case BattleCommand.RELOAD:
            this.commandReload();
            break;
        case BattleCommand.SPELL:
            this.castSpell(recentCommand.spellId);
            break;
        case BattleCommand.CHANNELLING:
            this.commandChannelling();
            break;
        case BattleCommand.DEFEND:
            this.commandDefend();
            break;
        case BattleCommand.MOMENTUM_TRANSFER:
            this.commandMomentumTransfer();
            break;
        case BattleCommand.MOMENTUM_OFF_HAND_ATTACK:
            this.commandMomentumOffHandAttack();
            break;
        default: // Momentum disengage: TODO
            SoundManager.playBuzzer();
            this._recentCommandWindow.activate();
            break;
    }
};

Scene_Battle.prototype.stop = function() {
    Scene_Base.prototype.stop.call(this);
    if (this.needsSlowFadeOut()) {
        this.startFadeOut(this.slowFadeSpeed(), false);
    } else {
        this.startFadeOut(this.fadeSpeed(), false);
    }
    this._actorWindow.close();
    this._enemyWindow.close();
};

Scene_Battle.prototype.needsSlowFadeOut = function() {
    return (SceneManager.isNextScene(Scene_Title) ||
        SceneManager.isNextScene(Scene_Gameover));
};

Scene_Battle.prototype.terminate = function() {
    Scene_Base.prototype.terminate.call(this);
};
