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
 * Pixel Motion — site-wide falling pixel field.
 *
 * A lightweight canvas layer that drops grid-snapped pixel squares in the
 * monochrome palette of the "Pixel Motion" reference (#ebeaee, #bcbac5,
 * #7b7a84, #3e3c43, #000000). Squares drift down, snap to a pixel grid and
 * shimmer, giving the digital "pixel motion" look instead of falling petals.
 *
 * Design notes:
 * - One fixed canvas, pointer-events: none, painted behind the page content,
 *   so it can never block a click, a form field or the photo carousel.
 * - ~30fps cap, DPR capped at 2, animation paused when the tab is hidden.
 * - prefers-reduced-motion: a single static frame is drawn, nothing moves.
 * - No inline styles or eval, so it works under a strict CSP.
 */
(function () {
    'use strict';

    // Palette taken from the reference shot (light -> dark greys).
    var PALETTE = ['#ebeaee', '#bcbac5', '#7b7a84', '#3e3c43', '#000000'];

    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    onReady(function () {
        if (!document.body || !document.createElement) {
            return;
        }

        var reduceMotion = false;
        try {
            reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch (e) { /* matchMedia unavailable */ }

        var canvas = document.createElement('canvas');
        canvas.className = 'pixel-motion';
        canvas.setAttribute('aria-hidden', 'true');
        canvas.setAttribute('role', 'presentation');
        document.body.insertBefore(canvas, document.body.firstChild);

        var ctx = canvas.getContext && canvas.getContext('2d');
        if (!ctx) {
            canvas.parentNode.removeChild(canvas);
            return;
        }

        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var width = 0;
        var height = 0;
        var cell = 12;
        var pixels = [];

        function rand(min, max) {
            return min + Math.random() * (max - min);
        }

        function makePixel(spawnAnywhere) {
            // Most pixels are single cells; a few are 2x2 for depth.
            var size = Math.random() < 0.22 ? 2 : 1;
            return {
                x: rand(0, width),
                y: spawnAnywhere ? rand(0, height) : rand(-height * 0.2, -cell * 2),
                size: size,
                speed: rand(20, 78) * (size === 2 ? 0.7 : 1),
                drift: rand(-10, 10),
                shade: PALETTE[Math.floor(Math.random() * PALETTE.length)],
                alpha: rand(0.12, 0.42),
                phase: Math.random() * Math.PI * 2,
                flicker: rand(0.7, 2.4)
            };
        }

        function drawPixel(p, seconds) {
            var side = cell * p.size;
            var x = Math.round(p.x / cell) * cell;
            var y = Math.round(p.y / cell) * cell;
            var pulse = 0.72 + 0.28 * Math.sin(seconds * p.flicker + p.phase);

            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = p.shade;
            ctx.fillRect(x, y, side, side);
        }

        function drawStatic(seconds) {
            ctx.clearRect(0, 0, width, height);
            for (var i = 0; i < pixels.length; i++) {
                drawPixel(pixels[i], seconds || 0);
            }
            ctx.globalAlpha = 1;
        }

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Keep the grid chunky on phones and fine on laptops.
            cell = Math.max(7, Math.min(18, Math.round(Math.min(width, height) / 78)));

            var target = Math.round((width * height) / 16000);
            target = Math.max(32, Math.min(220, target));

            pixels = [];
            for (var i = 0; i < target; i++) {
                pixels.push(makePixel(true));
            }

            if (reduceMotion) {
                drawStatic(0);
            }
        }

        var lastFrame = 0;
        var lastTime = 0;
        var rafId = null;

        function step(now) {
            rafId = window.requestAnimationFrame(step);

            // ~30fps is plenty for a slow drift and saves battery.
            if (now - lastFrame < 33) {
                return;
            }

            var dt = Math.min((now - lastFrame) / 1000, 0.1);
            lastFrame = now;
            lastTime = now / 1000;

            ctx.clearRect(0, 0, width, height);

            for (var i = 0; i < pixels.length; i++) {
                var p = pixels[i];
                p.y += p.speed * dt;
                p.x += p.drift * dt;

                if (p.y > height + cell) {
                    // Recycle at the top with a fresh shade and speed.
                    pixels[i] = makePixel(false);
                    continue;
                }
                if (p.x < -cell) {
                    p.x = width;
                } else if (p.x > width) {
                    p.x = -cell;
                }

                drawPixel(p, lastTime);
            }

            ctx.globalAlpha = 1;
        }

        function start() {
            if (reduceMotion || rafId !== null) {
                return;
            }
            lastFrame = 0;
            rafId = window.requestAnimationFrame(step);
        }

        function stop() {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(function () {
                resize();
                if (reduceMotion) {
                    drawStatic(0);
                }
            }, 150);
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        });

        resize();
        start();
    });
})();
