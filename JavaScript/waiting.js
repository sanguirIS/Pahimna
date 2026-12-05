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
 * Loading gate (waiting.html): animates a circular progress ring
 * from 0% to 100%, then continues to the terms page.
 */
(function () {
  'use strict';

  const circularProgress = document.querySelector('.circular-progress');
  const progressValue = document.querySelector('.progress-value');

  // Bail out quietly if this script is ever loaded on the wrong page.
  if (!circularProgress || !progressValue) return;

  let progressStartValue = 0;
  const progressEndValue = 100;
  const speed = 50;

  const progress = setInterval(() => {
    progressStartValue++;

    progressValue.textContent = progressStartValue + '%';
    circularProgress.style.background =
      'conic-gradient(#ff2e63 ' + progressStartValue * 3.6 + 'deg, rgba(255,255,255,0.12) 0deg)';

    if (progressStartValue >= progressEndValue) {
      clearInterval(progress);
      setTimeout(() => {
        window.location.href = 'terms&regulation.html';
      }, 400);
    }
  }, speed);
})();
