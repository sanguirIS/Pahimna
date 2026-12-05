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
 * Smart "Back" button (sub-pages).
 *
 * The sub-pages (password ideas, photo editor, memories, etc.) show a
 * "← Back" link. When the previous page is part of this site, clicking
 * "← Back" goes back to it; otherwise it follows the button's own href
 * (the main site). Falls back to the plain href if JavaScript is
 * unavailable.
 */
document.addEventListener('DOMContentLoaded', function () {
    const backBtns = document.querySelectorAll('.back-btn');
    backBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            // Only go back when the previous page is on this site —
            // history.length alone also counts entries from other
            // sites, which would strand the visitor off-site.
            const fromSameSite =
                document.referrer &&
                document.referrer.indexOf(window.location.origin) === 0;
            if (fromSameSite && window.history.length > 1) {
                window.history.back();
                return;
            }
            window.location.href = btn.href;
        });
    });
});
