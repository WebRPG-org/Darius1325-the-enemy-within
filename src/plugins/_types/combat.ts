// ----------------------

// File: competence.ts
// Author: Ersokili, 7evy, Sebibebi67
// Date: 12/09/2026
// Description: This file contains the type definitions for the combat objects in the game

// ----------------------
// Imports
// ----------------------

import { BattlerAI } from "./battlerAI";
import { BattleCommand } from "./enum";

export type Combat = {
    /**
     * NPCs in the fight
     * @example "[PHILLIPE_DESCARTES, DEFAULT]"
     */
    enemies : {
        npc : string,
    }[]
}

/**
 * Command used by an actor in battle, displayed in the "Recent" battle menu
 */
export type RecentBattleCommand = {
    command: BattleCommand;
    /**
     * Spell cast, for BattleCommand.SPELL
     * @example "DART"
     */
    spellId?: string;
};
