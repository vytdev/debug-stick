/*!
 * Debug Stick -- A Bedrock port of the debug stick tool from Java Edition.
 * Copyright (c) 2023-2026 Vincent Yanzee J. Tan <https://vytdev.github.io>
 *
 * This project is licensed under the MIT License.
 * This software is provided "as is" without warranty of any kind.
 * See LICENSE for the full terms.
 */

import config from './config.js';


/**
 * Cycle through an array.
 * @param arr The array.
 * @param curr The current value in the array.
 * @returns Next value.
 */
export function cycleArray<T>(arr: Array<T>, curr: T): T {
  return arr[(arr.indexOf(curr) + 1) % arr.length];
}


/**
 * Safely call a function. Catch errors into content log
 * @param func The function
 * @param args Arguments of the function
 * @returns [isError, result]
 */
export function safeCall<A extends any[], R>(
    func: (...args: A) => R, ...args: A): [false, R] | [true, any]
{
  try {
    return [false, func.apply({}, args)];
  }
  catch (e) {
    let msg = 'DEBUG STICK ERROR\n';
    msg    += 'Please report this issue on GitHub:\n';
    msg    += '  https://github.com/vytdev/debug-stick/issues/new\n';
    msg    += '\n';
    msg    += 'version: '           + config.version           + '\n';
    msg    += 'mc version: >= '     + config.minMcVer          + '\n';
    msg    += 'api version: '       + config.apiVer            + '\n';
    msg    += 'branch: '            + config.branch            + '\n';
    msg    += 'commit: '            + config.commit.slice(0,7) + '\n';
    msg    += '\n';

    msg += e;

    if (e instanceof Error && e?.stack)
      msg += `\n${e.stack}`;

    console.error(msg);
    return [true, e];
  }
}
