/**
 * @file Slash command handler functions that allow
 * manipulating DOM elements.
 *
 * @see {@link ./dom-cmds.js} for where slash commands are initialized.
 */

import { extUtils } from '../utils.js';

const { STParse } = STPALib;


/** @import {} from '../../../global' */

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * Slash command handler for triggering DOM events
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} vals - Unnamed arguments.
 *
 * @returns {Promise<string>} The pipe value.
 */
export async function domTriggerHandler(args, vals) {

    STPALib.STAssert.isString(vals, extUtils.tagString('The value can not be a closure.'));
    STPALib.STAssert.isString(args.type, extUtils.tagString('The \'type\' arg can not be a closure.'));

    const type = args.type;
    const selector = vals;

    $(selector).trigger(type);

    return args._scope.pipe;
}

/**
 * Slash command handler for setting
 * or getting DOM properties
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} vals - Unnamed arguments.
 *
 * @returns {Promise<string>} The stringified current or new DOM property value.
 */
export async function domPropHandler(args, vals) {

    STPALib.STAssert.isString(vals, extUtils.tagString('The value can not be a closure.'));
    STPALib.STAssert.isString(args.prop, extUtils.tagString('The \'prop\' arg can not be a closure.'));

    STPALib.STAssert.assert(
        typeof args.value === 'undefined' ||
        typeof args.value === 'string',

        extUtils.tagString('The \'value\' arg can not be a closure.'),
    );

    const prop = args.prop;
    const selector = vals;

    if (typeof args.value === 'undefined') {
        return String($(selector).prop(prop));

    } else {
        $(selector).prop(prop, STParse.parse(args.value));

        return String($(selector).prop(prop));
    }
}

/**
 * Slash command handler for setting
 * or getting DOM values
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} vals - Unnamed arguments.
 *
 * @returns {Promise<string>} The stringified current or new DOM value.
 */
export async function domValueHandler(args, vals) {

    STPALib.STAssert.isString(vals, extUtils.tagString('The value can not be a closure.'));

    STPALib.STAssert.assert(
        typeof args.value === 'undefined' ||
        typeof args.value === 'string',

        extUtils.tagString('The \'value\' arg can not be a closure.'),
    );

    const selector = vals;

    if (typeof args.value === 'undefined') {
        return String($(selector).val( ));

    } else {
        $(selector).val(STParse.toDOMValue(args.value));

        return String($(selector).val( ));
    }
}
