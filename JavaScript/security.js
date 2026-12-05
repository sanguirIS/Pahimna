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
 * Light-touch deterrents: hide raw phone numbers until clicked and
 * discourage casual copying of the page.
 *
 * These are deterrents, not real security — anything sent to the
 * browser can be read. Nothing here may break the page for a
 * legitimate visitor: no debugger traps, no forced overlays, and
 * printing (Ctrl+P) stays available.
 */
(function () {
    'use strict';

    // Discourage casual right-click "save as" on desktop. Keyboard
    // and assistive-technology users are unaffected.
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    // Discourage the most common inspection shortcuts (F12,
    // Ctrl+Shift+I/J/C, Ctrl+U). Print (Ctrl+P) and save (Ctrl+S)
    // are intentionally left alone for accessibility.
    document.addEventListener('keydown', function (e) {
        const k = e.keyCode || e.which;
        const blocked =
            k === 123 || // F12
            (e.ctrlKey && e.shiftKey && (k === 73 || k === 74 || k === 67)) || // Ctrl+Shift+I/J/C
            (e.ctrlKey && k === 85); // Ctrl+U
        if (blocked) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    // Protect phone links: reveal the number only on click.
    // The number stays in the DOM (base64 is obfuscation, not
    // encryption), but it is not visible in the rendered page.
    document.addEventListener('DOMContentLoaded', function () {
        const links = document.querySelectorAll('a[href^="tel:"]');
        links.forEach(function (link) {
            const number = link.getAttribute('href').replace('tel:', '');
            if (!number) return;
            let encoded = '';
            try {
                encoded = btoa(number);
            } catch (err) {
                return; // leave the plain link alone if encoding fails
            }
            link.setAttribute('data-secure', encoded);
            link.removeAttribute('href');
            link.style.cursor = 'pointer';
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const data = this.getAttribute('data-secure');
                if (data) {
                    try {
                        window.location.href = 'tel:' + atob(data);
                    } catch (err) {
                        /* ignore malformed data */
                    }
                }
            });
        });
    });

    // Prevent text selection on secure content areas (only injected
    // when the page actually uses the class, so strict-CSP pages
    // without it get no blocked inline style).
    if (document.querySelector('.secure-content')) {
        const style = document.createElement('style');
        style.textContent =
            '.secure-content {' +
            'user-select: none;' +
            '-webkit-user-select: none;' +
            '-moz-user-select: none;' +
            '-ms-user-select: none;' +
            '}';
        document.head.appendChild(style);
    }

    // Prevent downloading videos by dragging them out of the page.
    // (Right-click "Save video as..." is already blocked by the global
    // context-menu handler above.)
    document.addEventListener('dragstart', function (e) {
        if (e.target && e.target.tagName === 'VIDEO') {
            e.preventDefault();
            return false;
        }
    });
})();
