// $PluginCompiler TEW_Combat.js

import TEW from "../../../_types/tew";
import { ActorWeapon } from "../../../base/stats/Game_BattlerBase";
import Window_TacticsCommandBase from "../Window_TacticsCommandBase";

// $StartCompilation

//-----------------------------------------------------------------------------
// Window_TacticsWeaponList
//
// Switch weapons window: weapons carried by the actor. Equipped weapons are grayed out, so that a point is only
// spent when a weapon is actually switched (see Game_Action.applySwitchWeapons).

function Window_TacticsWeaponList() {
    this.initialize.apply(this, arguments);
}

Window_TacticsWeaponList.IMAGE_CACHE_RID = 'battleWeaponList';
Window_TacticsWeaponList.TEXT_MAX_WIDTH = 240;
Window_TacticsWeaponList.SYMBOL = 'weapon';

export default Window_TacticsWeaponList.prototype = Object.create(Window_TacticsCommandBase.prototype);
Window_TacticsWeaponList.prototype.constructor = Window_TacticsWeaponList;

Window_TacticsWeaponList.prototype.initialize = function() {
    Window_TacticsCommandBase.prototype.initialize.call(this);
};

/**
 * Weapon commands carry the weapon data (MeleeWeapon or RangedWeapon) as ext, and are drawn with the weapon's icon
 */
Window_TacticsWeaponList.prototype.makeCommandList = function() {
    if (this._actor) {
        const canSwitch = BattleManager.canActOrMove();
        this._actor._weapons.forEach((actorWeapon: ActorWeapon) => {
            const weapon = TEW.COMBAT.getWeaponFromId(actorWeapon.id);
            if (weapon) {
                const isEquipped = actorWeapon.isInMainHand || actorWeapon.isInSecondHand;
                this.addIconCommand(weapon.name, Window_TacticsWeaponList.SYMBOL, canSwitch && !isEquipped, weapon,
                    undefined, weapon.icon);
            }
        });
    }
};

/**
 * First weapon that can be equipped
 */
Window_TacticsWeaponList.prototype.selectLast = function() {
    this.select(Math.max(this._list.findIndex(command => command.enabled), 0));
};

Window_TacticsWeaponList.prototype.menuLevel = function() {
    return 2;
};
Window_TacticsWeaponList.prototype.textMaxWidth = function() {
    return Window_TacticsWeaponList.TEXT_MAX_WIDTH;
};
Window_TacticsWeaponList.prototype.imageCacheRid = function() {
    return Window_TacticsWeaponList.IMAGE_CACHE_RID;
};
Window_TacticsWeaponList.prototype.icons = function() {
    return [];
};
