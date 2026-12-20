/*!
 * Debug Stick -- A Bedrock port of the debug stick tool from Java Edition.
 * Copyright (c) 2023-2026 Vincent Yanzee J. Tan <https://vytdev.github.io>
 *
 * This project is licensed under the MIT License.
 * This software is provided "as is" without warranty of any kind.
 * See LICENSE for the full terms.
 */

import { ItemStack } from '@minecraft/server';

import {
  BlockType,
  PropName
} from './helpers.js';


/**
 * @class
 * Manages the selected properties of a debug stick item.
 */
export class DebugPropertySelections {

  /**
   * @constructor
   * Creates a new {@link DebugPropertySelections} instance.
   * @param id The persistence ID.
   */
  constructor(item: ItemStack) {
    this.item = item;
  }

  /** Dynamic property key prefix */
  static readonly STORAGE_ID_PREFIX = 'sel$';

  /**
   * @readonly
   * The item.
   */
  readonly item: ItemStack;

  /**
   * Get the currently selected prop of the debug stick tool for the given
   * block type.
   * @param blockType The block type identifier.
   * @returns The selected prop or null if not yet set.
   */
  getForBlock(blockType: BlockType): PropName {
    return this.item.getDynamicProperty(
        DebugPropertySelections.STORAGE_ID_PREFIX + blockType) as PropName;
  }


  /**
   * Set the currently selected prop of the debug stick tool for the given
   * block type.
   * @param blockType The block type identifier.
   * @param prop The name of the property to be set as selected.
   */
  setForBlock(blockType: BlockType, prop: PropName): void {
    this.item.setDynamicProperty(
        DebugPropertySelections.STORAGE_ID_PREFIX + blockType, prop);
  }
}
