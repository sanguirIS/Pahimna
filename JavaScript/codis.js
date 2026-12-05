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
 * Captcha gate (HOME.html).
 *
 * Generates a 5-character code, shows it spaced out, and checks the
 * visitor's answer. On success it continues to waiting.html.
 */
(function () {
  'use strict';

  const captchaTextBox = document.querySelector('.captch_box input');
  const refreshButton = document.querySelector('.refresh_button');
  const captchaInputBox = document.querySelector('.captch_input input');
  const message = document.querySelector('.message');
  const submitButton = document.querySelector('.button');

  // Bail out quietly if this script is ever loaded on the wrong page.
  if (!captchaTextBox || !refreshButton || !captchaInputBox || !message || !submitButton) {
    return;
  }

  let captchaText = '';

  function generateCaptcha() {
    const randomString = Math.random().toString(36).substring(2, 7);
    const changeString = randomString.split('').map((char) =>
      Math.random() > 0.5 ? char.toUpperCase() : char
    );
    captchaText = changeString.join('');
    captchaTextBox.value = changeString.join('   ');
  }

  function refreshBtnClick() {
    generateCaptcha();
    captchaInputBox.value = '';
    captchaKeyUpValidate();
  }

  function captchaKeyUpValidate() {
    submitButton.classList.toggle('disabled', !captchaInputBox.value);
    if (!captchaInputBox.value) message.classList.remove('active');
  }

  function submitBtnClick() {
    // The .disabled class is only visual — guard here so an empty
    // submit can never pass (or throw on a null captcha).
    if (!captchaInputBox.value) return;
    const userInput = captchaInputBox.value.replace(/\s+/g, '');
    message.classList.add('active');
    if (userInput === captchaText) {
      message.textContent = 'Tama Kapatid!';
      message.style.color = '#826afb';
      window.location.href = 'waiting.html';
    } else {
      message.textContent = 'Mali Kapatid, subukan muli.';
      message.style.color = '#FF2525';
      refreshBtnClick();
    }
  }

  refreshButton.addEventListener('click', refreshBtnClick);
  captchaInputBox.addEventListener('keyup', captchaKeyUpValidate);
  // Registered once (the old code re-registered this on every keyup).
  captchaInputBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitBtnClick();
  });
  submitButton.addEventListener('click', submitBtnClick);
  generateCaptcha();
})();
