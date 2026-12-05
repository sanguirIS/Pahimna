/*
Pahimna - personal website and creative hub.
Copyright (C) 2026 DJKAM & DEVKLENN

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/


/**
 * Password generator (hytemala/pass.html).
 *
 * Uses crypto.getRandomValues when available so generated passwords
 * are not predictable from Math.random().
 */
(function () {
    'use strict';

    const generateButtonEl = document.querySelector('.generate-button');
    const uppercaseCheckboxEl = document.querySelector('.uppercase-checkbox');
    const lowercaseCheckboxEl = document.querySelector('.lowercase-checkbox');
    const numbersCheckboxEl = document.querySelector('.numbers-checkbox');
    const symbolsCheckboxEl = document.querySelector('.symbols-checkbox');
    const passwordDisplayEl = document.querySelector('.password-display');
    const passwordLengthInputEl = document.querySelector('.input-length');
    const copyButtonEl = document.querySelector('.copy-button');

    // Bail out quietly if this script is ever loaded on the wrong page.
    if (!generateButtonEl || !passwordDisplayEl || !passwordLengthInputEl) return;

    const symbols = '!@#$%^&*()_-+=<>?/:;{}[]';
    let password = '';

    function getRandomInteger(min, max) {
        // Cryptographically secure random integer in [min, max).
        if (window.crypto && window.crypto.getRandomValues) {
            const range = max - min;
            const buf = new Uint32Array(1);
            // Rejection sampling avoids modulo bias.
            const limit = Math.floor(0xffffffff / range) * range;
            let x;
            do {
                window.crypto.getRandomValues(buf);
                x = buf[0];
            } while (x >= limit);
            return min + (x % range);
        }
        return Math.floor(Math.random() * (max - min)) + min;
    }

    function getRandomUppercase() {
        return String.fromCharCode(getRandomInteger(65, 91));
    }

    function getRandomLowercase() {
        return String.fromCharCode(getRandomInteger(97, 123));
    }

    function getRandomNumber() {
        return String(getRandomInteger(0, 10));
    }

    function getRandomSymbol() {
        const index = getRandomInteger(0, symbols.length);
        return symbols.charAt(index);
    }

    function generatePassword() {
        password = '';
        let passwordLength = parseInt(passwordLengthInputEl.value, 10);
        if (!Number.isFinite(passwordLength) || passwordLength < 1) {
            passwordLength = 12;
        }
        passwordLength = Math.min(passwordLength, 128);

        const funcArray = [];
        if (uppercaseCheckboxEl && uppercaseCheckboxEl.checked) {
            password += getRandomUppercase();
            funcArray.push(getRandomUppercase);
        }
        if (lowercaseCheckboxEl && lowercaseCheckboxEl.checked) {
            password += getRandomLowercase();
            funcArray.push(getRandomLowercase);
        }
        if (numbersCheckboxEl && numbersCheckboxEl.checked) {
            password += getRandomNumber();
            funcArray.push(getRandomNumber);
        }
        if (symbolsCheckboxEl && symbolsCheckboxEl.checked) {
            password += getRandomSymbol();
            funcArray.push(getRandomSymbol);
        }

        if (funcArray.length === 0) {
            passwordDisplayEl.value = '';
            return;
        }

        for (let i = 0; i < passwordLength - funcArray.length; i++) {
            const index = getRandomInteger(0, funcArray.length);
            password += funcArray[index]();
        }

        passwordDisplayEl.value = password;
    }

    async function copyPasswordToClipboard() {
        if (!password) return;
        try {
            await navigator.clipboard.writeText(password);
            alert('Password Copied to clipboard');
        } catch (error) {
            // Clipboard API needs a secure context + permission; fall
            // back to selecting the field so the visitor can copy it.
            passwordDisplayEl.focus();
            passwordDisplayEl.select();
        }
    }

    generateButtonEl.addEventListener('click', generatePassword);
    if (copyButtonEl) copyButtonEl.addEventListener('click', copyPasswordToClipboard);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            generatePassword();
        }
    });
})();
