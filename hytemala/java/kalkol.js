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
 * Photo editor (hytemala/pectol.html): filters, rotation/flip,
 * reset, and save-as-JPEG via canvas.
 */
(function () {
    'use strict';

    const fileInput = document.querySelector('.file-input');
    const filterOptions = document.querySelectorAll('.filter button');
    const filterName = document.querySelector('.filter-info .name');
    const filterValue = document.querySelector('.filter-info .value');
    const filterSlider = document.querySelector('.slider input');
    const rotateOptions = document.querySelectorAll('.rotate button');
    const previewImg = document.querySelector('.preview-img img');
    const resetFilterBtn = document.querySelector('.reset-filter');
    const chooseImgBtn = document.querySelector('.choose-img');
    const saveImgBtn = document.querySelector('.save-img');
    const container = document.querySelector('.container');

    // Bail out quietly if this script is ever loaded on the wrong page.
    if (!fileInput || !previewImg || !filterSlider || !saveImgBtn) return;

    let brightness = '100', saturation = '100', inversion = '0', grayscale = '0';
    let rotate = 0, flipHorizontal = 1, flipVertical = 1;
    let objectUrl = null;

    const loadImage = () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(file);
        previewImg.src = objectUrl;
        previewImg.addEventListener('load', () => {
            if (resetFilterBtn) resetFilterBtn.click();
            if (container) container.classList.remove('disable');
        }, { once: true });
    };

    const applyFilter = () => {
        previewImg.style.transform = `rotate(${rotate}deg) scale(${flipHorizontal}, ${flipVertical})`;
        previewImg.style.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;
    };

    filterOptions.forEach(option => {
        option.addEventListener('click', () => {
            const active = document.querySelector('.filter .active');
            if (active) active.classList.remove('active');
            option.classList.add('active');
            if (filterName) filterName.innerText = option.innerText;

            if (option.id === 'brightness') {
                filterSlider.max = '200';
                filterSlider.value = brightness;
                if (filterValue) filterValue.innerText = `${brightness}%`;
            } else if (option.id === 'saturation') {
                filterSlider.max = '200';
                filterSlider.value = saturation;
                if (filterValue) filterValue.innerText = `${saturation}%`;
            } else if (option.id === 'inversion') {
                filterSlider.max = '100';
                filterSlider.value = inversion;
                if (filterValue) filterValue.innerText = `${inversion}%`;
            } else {
                filterSlider.max = '100';
                filterSlider.value = grayscale;
                if (filterValue) filterValue.innerText = `${grayscale}%`;
            }
        });
    });

    const updateFilter = () => {
        if (filterValue) filterValue.innerText = `${filterSlider.value}%`;
        const selectedFilter = document.querySelector('.filter .active');
        if (!selectedFilter) return;

        if (selectedFilter.id === 'brightness') {
            brightness = filterSlider.value;
        } else if (selectedFilter.id === 'saturation') {
            saturation = filterSlider.value;
        } else if (selectedFilter.id === 'inversion') {
            inversion = filterSlider.value;
        } else {
            grayscale = filterSlider.value;
        }
        applyFilter();
    };

    rotateOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (option.id === 'left') {
                rotate -= 90;
            } else if (option.id === 'right') {
                rotate += 90;
            } else if (option.id === 'horizontal') {
                flipHorizontal = flipHorizontal === 1 ? -1 : 1;
            } else {
                flipVertical = flipVertical === 1 ? -1 : 1;
            }
            applyFilter();
        });
    });

    const resetFilter = () => {
        brightness = '100'; saturation = '100'; inversion = '0'; grayscale = '0';
        rotate = 0; flipHorizontal = 1; flipVertical = 1;
        if (filterOptions[0]) filterOptions[0].click();
        applyFilter();
    };

    const saveImage = () => {
        if (!previewImg.naturalWidth || !previewImg.naturalHeight) return;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = previewImg.naturalWidth;
        canvas.height = previewImg.naturalHeight;

        ctx.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;
        ctx.translate(canvas.width / 2, canvas.height / 2);
        if (rotate !== 0) {
            ctx.rotate(rotate * Math.PI / 180);
        }
        ctx.scale(flipHorizontal, flipVertical);
        ctx.drawImage(previewImg, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);

        const link = document.createElement('a');
        link.download = 'image.jpg';
        link.href = canvas.toDataURL('image/jpeg', 0.92);
        link.click();
    };

    filterSlider.addEventListener('input', updateFilter);
    if (resetFilterBtn) resetFilterBtn.addEventListener('click', resetFilter);
    saveImgBtn.addEventListener('click', saveImage);
    fileInput.addEventListener('change', loadImage);
    if (chooseImgBtn) chooseImgBtn.addEventListener('click', () => fileInput.click());
})();
