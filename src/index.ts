/*!
 * Debug Stick -- A Bedrock port of the debug stick tool from Java Edition.
 * Copyright (c) 2023-2026 Vincent Yanzee J. Tan <https://vytdev.github.io>
 *
 * This project is licensed under the MIT License.
 * This software is provided "as is" without warranty of any kind.
 * See LICENSE for the full terms.
 */

//  TODO: i realized i made a lot of unnecessary abstractions
//  and wrapper functions. imma fix it later


import { Block, Player, system, world } from '@minecraft/server';
import { DebugStickContext } from './context.js';
import { safeCall } from './utils.js';

import {
  DEBUG_STICK_ID,
  displayBlockInfo,
  updateBlockProperty,
  changeSelectedProperty,
} from './debug-stick.js';


// Java behaviour:
// - left-click = select property
// - right-click = change state value
// - shift + (left-or-right-)click = cycle in reverse

// This behaviour:
// - left-click = select property
// - right-click = change state value
// - shift + right-click = block viewer


interface CommonProps {
  block: Block,
  player: Player,
}

function handleTask<T extends CommonProps>(
      ev: T, task: (ctx: DebugStickContext<T>) => void)
{
  system.run(() => {
    const [result, isError] = safeCall(function() {
      const inventory = ev.player.getComponent('minecraft:inventory');
      if (!inventory)
        throw new Error('Could not get inventory component from player');

      const slot = ev.player.selectedSlotIndex;
      const item = inventory.container.getItem(slot);

      /* ??? */
      if (!item)
        throw new Error('Selected ItemStack disappeared');
      if (item.typeId != DEBUG_STICK_ID)
        throw new Error('dis not even the stik');  /* impossible */

      const ctx = new DebugStickContext(ev.block, ev.player, item, ev);

      /* do the work */
      task(ctx);

      /* ive been trying to fix this since last year only to realize
         that the ItemStack that i am getting is js a frickin copy
         the entire time!!! */
      inventory.container.setItem(slot, item);
    });
    if (isError)
      ev.player.sendMessage('§c' + result);
  });
}



// Short tap/click trigger
world.beforeEvents.playerInteractWithBlock.subscribe(ev => {
  if (ev.itemStack?.typeId != DEBUG_STICK_ID)
    return;
  ev.cancel = true;

  handleTask(ev, (ctx) => {
    if (ev.player.isSneaking)   // show block viewer
      displayBlockInfo(ctx);
    else
      updateBlockProperty(ctx);
    });
});


// Long press/block break triggers.
world.beforeEvents.playerBreakBlock.subscribe(ev => {
  if (ev.itemStack?.typeId != DEBUG_STICK_ID)
    return;
  ev.cancel = true;

  handleTask(ev, (ctx) => {
    changeSelectedProperty(ctx);
  });
});
