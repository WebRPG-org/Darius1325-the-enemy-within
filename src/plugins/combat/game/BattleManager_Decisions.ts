// $PluginCompiler TEW_Combat.js

import TEW from "../../_types/tew";
import { BattleCommand, BattleOption } from "../../_types/enum";
import { RecentBattleCommand } from "../../_types/combat";
import { MomentumAction } from "./BattleManager_Momentum";
import { BattleDecision } from "../../_types/battlerAI";
import { BattlePhase } from "./BattleManager";

// $StartCompilation

//-----------------------------------------------------------------------------
// BattleManager - decisions
//
// Every action of a battle goes through a BattleDecision (see _types/battlerAI.ts):
//  - enemies get theirs from their AI (TEW_EnemyAI.ts) in updateEnemyPhase, after a chance to spend their momentum
//  - players build theirs through the battle menu and the targetting phases (BattleManager_Input.ts)
// executeDecision then resolves it with a Game_Action.

// ----------------------
// Action & move points of the active battler
// ----------------------

BattleManager.canMove = function() {
    return !!this._subject && this._subject.hasMovePoint();
};

BattleManager.canRun = function() {
    return !!this._subject && this._subject.hasActionPoint() && this._subject.hasMovePoint();
};

BattleManager.canAct = function() {
    return !!this._subject && this._subject.hasActionPoint();
};

BattleManager.canActOrMove = function() {
    return !!this._subject && (this._subject.hasActionPoint() || this._subject.hasMovePoint());
};

/**
 * Switching weapons costs a move point, or an action point if no move point is left
 */
BattleManager.canSwitchWeapons = function() {
    return this._subject.hasWeaponToSwitch();
};

/**
 * Whether the active battler can still do something: act, move, or spend momentum on a free action
 */
BattleManager.canInput = function() {
    return this.canActOrMove() || this.canUseMomentumAction();
};

BattleManager.spendMove = function() {
    if (this._subject) {
        this._subject.spendMovePoint();
    }
};

BattleManager.spendAction = function() {
    if (this._subject) {
        this._subject.spendActionPoint();
    }
};

// ----------------------
// Decisions
// ----------------------

BattleManager.updateEnemyPhase = function() {
    $gameTroop.setupTactics([this._subject]); // TODO optimization

    // Spend momentum on a free action if relevant, otherwise call custom decision algorithm
    const allies = $gameTroopTs.aliveMembers();
    const enemies = $gamePartyTs.aliveMembers();
    const decisionAlgorithm = this._subject.getAI();
    const decision: BattleDecision = this._subject.momentumDecision(allies, enemies)
        || decisionAlgorithm(this._subject, allies, enemies);
    console.log("Decision: ", decision);

    this.executeDecision(decision);
};

/**
 * Resolve a decision taken by the active battler. Movements are then processed in the ProcessMove phase,
 * other actions end right away.
 * Modifiers are passed to the Game_Action (e.g. { momentumAction } for a free action paid with momentum).
 */
BattleManager.executeDecision = function(decision: BattleDecision, modifiers = {}) {
    this.supplementActionParameters(decision);
    if (this._subject.isActor()) {
        const recentCommand = this.recentCommandFromDecision(decision, modifiers);
        if (recentCommand) {
            this._subject.registerRecentBattleCommand(recentCommand);
        }
    }
    this._decisionPointsBefore = this._subject.actionAndMovePoints();
    this._decisionAction = new Game_Action(this._subject, false, decision, modifiers);
    this._decisionAction.apply();
    $gameMap.clearTiles();
    if (this._decisionAction.hasPendingMove()) {
        this._battlePhase = BattlePhase.ProcessMove;
    } else {
        this.onDecisionEnd();
    }
};

/**
 * Complete a decision with the subject's equipped weapon when it needs one and none was given
 */
BattleManager.supplementActionParameters = function(decision: BattleDecision) {
    const option = decision.option;
    if (!decision.weapon && (option === BattleOption.MELEE_ATTACK || option === BattleOption.RANGED_ATTACK || option === BattleOption.RELOAD)) {
        const weaponId = this._subject.equippedWeapon().id;
        decision.weapon = TEW.DATABASE.WEAPONS.MELEE_SET[weaponId] || TEW.DATABASE.WEAPONS.RANGED_SET[weaponId]; // TODO second hand
    } else if (option === BattleOption.USE_ITEM) {
        // TODO
    } else if (option === BattleOption.USE_SPELL) {
        // TODO
    }
};

/**
 * ProcessMove phase: move the subject along its decision path, one tile at a time
 */
BattleManager.updateMove = function() {
    if (this._subject.isMoving()) {
        return;
    }
    if (this._subject.hasPendingMoveStep()) {
        this._subject.processMoveStep();
    } else {
        this._decisionAction.onMoveEnd();
        this.onDecisionEnd();
    }
};

/**
 * After a decision is resolved:
 *  - an enemy is asked for another decision as long as it can act and its last decision did something
 *    (spent points, or momentum for free actions)
 *  - a player gets the battle menu back as long as it can act
 * Otherwise, or after a WAIT decision, the battler's turn ends.
 */
BattleManager.onDecisionEnd = function() {
    const action = this._decisionAction;
    this._decisionAction = null;
    $gameMap.clearTiles();
    const isWait = action.option() === BattleOption.WAIT;
    if (this._subject.isEnemy()) {
        const hasSpentPoints = this._subject.actionAndMovePoints() < this._decisionPointsBefore;
        const hasActed = hasSpentPoints || action.hasSpentMomentum();
        if (!isWait && hasActed && this._subject.isAlive() && this.canInput()) {
            this.updateEnemyPhase();
            return;
        }
    } else if (!isWait && this.canPlayerKeepInput()) {
        this.resumePlayerInput();
        return;
    }
    this.endAction();
};

/**
 * Players keep control until they wait or have nothing left to do
 */
BattleManager.canPlayerKeepInput = function() {
    return this._subject.isAlive() && this.canInput() && this._subject.canInput();
};

/**
 * Back to the battle menu of the active player, after a decision or a free action
 */
BattleManager.resumePlayerInput = function() {
    this._previewMoveOption = BattleOption.WALK;
    $gameSelector.performTransfer(this._subject.x, this._subject.y);
    this._battlePhase = BattlePhase.InputCommand;
};

// ----------------------
// Recent commands (Recent battle menu)
// ----------------------

/**
 * Battle menu command a player decision comes from. Wait is never registered.
 */
BattleManager.recentCommandFromDecision = function(decision: BattleDecision, modifiers: { momentumAction?: MomentumAction } = {}): RecentBattleCommand | undefined {
    switch (decision.option) {
        case BattleOption.WALK:
            return { command: BattleCommand.WALK };
        case BattleOption.RUN:
            return { command: BattleCommand.RUN };
        case BattleOption.CHARGE:
            return { command: BattleCommand.CHARGE };
        case BattleOption.SWITCH_WEAPONS:
            return { command: BattleCommand.SWITCH_WEAPONS };
        case BattleOption.MELEE_ATTACK:
        case BattleOption.RANGED_ATTACK:
            return modifiers.momentumAction === MomentumAction.OFF_HAND_ATTACK
                ? { command: BattleCommand.MOMENTUM_OFF_HAND_ATTACK }
                : { command: BattleCommand.ATTACK };
        case BattleOption.RELOAD:
            return { command: BattleCommand.RELOAD };
        case BattleOption.USE_SPELL: {
            const spellId = TEW.DATABASE.SPELLS.ARRAY.find(([_, spell]) => spell === decision.spell)?.[0];
            return spellId ? { command: BattleCommand.SPELL, spellId } : undefined;
        }
        case BattleOption.MOMENTUM_TRANSFER:
            return { command: BattleCommand.MOMENTUM_TRANSFER };
        case BattleOption.DEFEND:
            return { command: BattleCommand.DEFEND };
        default:
            return undefined;
    }
};

/**
 * Whether the active battler can use a recent command right now, with the same conditions as in the other battle menus
 */
BattleManager.canUseRecentCommand = function(recentCommand: RecentBattleCommand) {
    const subject = this._subject;
    if (!subject) {
        return false;
    }
    switch (recentCommand.command) {
        case BattleCommand.WALK:
            return this.canMove();
        case BattleCommand.RUN:
        case BattleCommand.CHARGE:
            return this.canRun();
        case BattleCommand.SWITCH_WEAPONS:
            return this.canSwitchWeapons();
        case BattleCommand.ATTACK:
            return this.canAct() && !subject.needsReload();
        case BattleCommand.RELOAD:
            return this.canAct() && subject.needsReload();
        case BattleCommand.SPELL:
            return this.canAct() && subject.hasSpell(recentCommand.spellId);
        case BattleCommand.CHANNELLING:
        case BattleCommand.DEFEND:
            return this.canAct();
        case BattleCommand.MOMENTUM_TRANSFER:
            return this.canTransferMomentum();
        case BattleCommand.MOMENTUM_DISENGAGE:
            return this.canDisengageWithMomentum();
        case BattleCommand.MOMENTUM_OFF_HAND_ATTACK:
            return this.canMomentumAttack();
        default:
            return false;
    }
};
