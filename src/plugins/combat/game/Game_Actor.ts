// $PluginCompiler TEW_Combat.js

import Game_Battler from "./Game_Battler";
import { RecentBattleCommand } from "../../_types/combat";

export default interface Game_Actor extends Game_Battler {
    _recentBattleCommands: RecentBattleCommand[];

    setLastSpell: (spellId: string) => void;
    lastSpellId: () => string | null;
    recentBattleCommands: () => RecentBattleCommand[];
    registerRecentBattleCommand: (recentCommand: RecentBattleCommand) => void;
};

// $StartCompilation

//-----------------------------------------------------------------------------
// Game_Actor
//
// The game object class for an actor.

TEW.MEMORY.gameActorInitMembers = Game_Actor.prototype.initMembers;
Game_Actor.prototype.initMembers = function() {
    TEW.MEMORY.gameActorInitMembers.call(this);
    this._lastSpell = new Game_Item();
    this._recentBattleCommands = [];
};

Game_Actor.prototype.currentData = function() {
    return Game_Battler.prototype.currentData.call(this).concat(this.currentClass());
};

Game_Actor.prototype.setupEvent = function(eventId) {
    Game_Battler.prototype.setupEvent.call(this, eventId);
    this.event().setPriorityType(1);
    // to find a path to through an actor
    this._char.setIsActor(true);
};

Game_Actor.prototype.currentBattler = function() {
    return this.actor();
};

Game_Actor.prototype.indexTs = function() {
    return $gamePartyTs.members().indexOf(this);
};

Game_Actor.prototype.friendsUnitTS = function() {
    return $gamePartyTs;
};

Game_Actor.prototype.opponentsUnitTS = function() {
    return $gameTroopTs;
};

Game_Actor.prototype.savePosition = function() {
    $gameTemp.setPosition(this.x, this.y);
    $gameTemp.setDirection(this.event().direction());
};

Game_Actor.prototype.restorePosition = function() {
    var positionX = $gameTemp.positionX();
    var positionY = $gameTemp.positionY();
    this.event().setPosition(positionX, positionY);
    this.event().setDirection($gameTemp.direction());
    this._tx = positionX;
    this._ty = positionY;
};

Game_Actor.prototype.refreshImage = function() {
    this.event().setImage(this.characterName(), this.characterIndex());
};

TEW.MEMORY.gameActorPerformCollapse = Game_Actor.prototype.performCollapse;
Game_Actor.prototype.performCollapse = function() {
    TEW.MEMORY.gameActorPerformCollapse.call(this);
    this.requestEffect('bossCollapse');
};

TEW.MEMORY.gameActorIsBattleMember = Game_Actor.prototype.isBattleMember;
Game_Actor.prototype.isBattleMember = function() {
    if ($gamePartyTs.inBattle()) {
        return $gamePartyTs.members().contains(this);
    } else {
        return TEW.MEMORY.gameActorIsBattleMember.call(this);
    }
};

// Game_Item.setObject expects an [ID, data] entry for spells
Game_Actor.prototype.setLastSpell = function(spellId: string) {
    this._lastSpell.setObject([spellId, TEW.DATABASE.SPELLS.SET[spellId]]);
};

Game_Actor.prototype.lastSpellId = function(): string | null {
    return this._lastSpell && this._lastSpell.isSpell() ? this._lastSpell._itemId : null;
};

Game_Actor.prototype.onActionEnd = function() {
    Game_Battler.prototype.onActionEnd.call(this);
    this.event().setStepAnime(true);
};

Game_Actor.prototype.getTurnOrderSpriteName = function() {
    return this.name();
};

// TODO this is RMMV base implem, we need to change KO/death handling
Game_Actor.prototype.refresh = function() {
    Game_BattlerBase.prototype.refresh.call(this);
    if (this.hp === 0) {
        this.addState(this.deathStateId());
    } else {
        this.removeState(this.deathStateId());
    }
};

/**
 * Last commands used in battle, most recent first (Recent battle menu)
 */
Game_Actor.prototype.recentBattleCommands = function(): RecentBattleCommand[] {
    if (!this._recentBattleCommands) {
        this._recentBattleCommands = []; // Saves made before the Recent menu existed
    }
    return this._recentBattleCommands;
};

/**
 * A command used again moves back to the top of the list instead of being duplicated
 */
Game_Actor.prototype.registerRecentBattleCommand = function(recentCommand: RecentBattleCommand) {
    const others = this.recentBattleCommands().filter((other: RecentBattleCommand) =>
        other.command !== recentCommand.command || other.spellId !== recentCommand.spellId);
    this._recentBattleCommands = [recentCommand, ...others].slice(0, TEW.COMBAT.SYSTEM.recentCommandsMax);
};

// unused RMMV base function
Game_Actor.prototype.hasNoWeapons = function() {
    return false;
};
