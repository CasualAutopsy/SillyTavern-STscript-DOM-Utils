/**
 * @file Registers the extension's DOM slash commands with SillyTavern.
 *
 * @see {@link ./dom-handlers.js} for command handler functions.
 */

import {
    domTriggerHandler,
    domPropHandler,
    domValueHandler,
} from './dom-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dom-trigger',
        callback: domTriggerHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'type',
                description: 'The type of the event to trigger.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The selector of the element to trigger the event on.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'void',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dom-prop',
        callback: domPropHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'prop',
                description: 'The property to set or get.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'value',
                description: 'The value to set the property to.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.BOOLEAN,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                ],
                isRequired: false,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The selector of the element to set or get the property on.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The new/current property value.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dom-value',
        callback: domValueHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'value',
                description: 'The value to set the value to.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    'string list',
                ],
                isRequired: false,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The selector of the element to set or get the value on.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The new/current value.',
    }));

};
