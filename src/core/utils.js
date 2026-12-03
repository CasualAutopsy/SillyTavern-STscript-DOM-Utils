/**
 * @file Utility functions for the DOM-Utils extension.
 */

/** @import {} from '../../global' */


export const extUtils = {
    console: {
        log: console.log.bind(console, '[DOM-Utils] '),

        warn: console.warn.bind(console, '[DOM-Utils] '),

        error: console.error.bind(console, '[DOM-Utils] '),
    },

    toastr: {
        /**
         * Displays an info message using toastr.
         *
         * @param {string} msg - The message to display.
         */// @ts-expect-error - Core SillyTavern typing issue.
        info: (msg) => {toastr.info('[DOM-Utils] ' + msg);},

        /**
         * Displays a success message using toastr.
         *
         * @param {string} msg - The message to display.
         */// @ts-expect-error - Core SillyTavern typing issue.
        success: (msg) => {toastr.success('[DOM-Utils] ' + msg);},

        /**
         * Displays a warning message using toastr.
         *
         * @param {string} msg - The message to display.
         */// @ts-expect-error - Core SillyTavern typing issue.
        warning: (msg) => {toastr.warning('[DOM-Utils] ' + msg);},

        /**
         * Displays an error message using toastr.
         *
         * @param {string} msg - The message to display.
         */// @ts-expect-error - Core SillyTavern typing issue.
        error: (msg) => {toastr.error('[DOM-Utils] ' + msg);},
    },

    /**
     * Adds the DOM-Utils prefix tag to a string.
     *
     * @param {string} str - The string to add the DOM-Utils prefix tag to.
     *
     * @returns {string} The string with the DOM-Utils prefix tag.
     */
    tagString: (str) => `[DOM-Utils] ${str}`,
};
