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
 * Gallery pages (stibsis / Pinsan / jcls): requirements dialog and
 * carousel pause/resume. The dialog itself is a native <dialog>, so
 * Escape and the Close button work even without this script.
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var banner = document.querySelector('.banner');
        var openBtn = document.getElementById('reqOpen');
        var dialog = document.getElementById('reqDialog');
        var pauseBtn = document.getElementById('reqPause');

        if (!banner || !dialog) return;

        if (openBtn) {
            openBtn.addEventListener('click', function () {
                if (typeof dialog.showModal === 'function') {
                    if (!dialog.open) dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
            });
        }

        // Clicking the backdrop (outside the panel) closes the dialog.
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close();
        });

        if (pauseBtn) {
            pauseBtn.addEventListener('click', function () {
                var paused = banner.classList.toggle('carousel-paused');
                pauseBtn.textContent = paused ? '▶ Resume carousel' : '⏸ Pause carousel';
                pauseBtn.setAttribute('aria-pressed', String(paused));
            });
        }
    });
})();
