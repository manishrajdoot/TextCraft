(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const canvas = $('#preview-canvas');
  const ctx = canvas.getContext('2d');
  const input = $('#text-input');
  const fontSelect = $('#font-select');
  const sizeRange = $('#size-range');
  const ink = $('#text-color');
  const background = $('#background-color');
  const format = $('#format-select');
  const toast = $('#toast');
  const state = { align: 'center', bold: false, italic: false, uppercase: false, transparent: false };
  let toastTimer;

  const colorHex = (value) => value.toUpperCase();
  const effectiveText = () => state.uppercase ? input.value.toLocaleUpperCase() : input.value;

  function roundedRect(context, x, y, width, height, radius) {
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
  }

  function drawPreview() {
    if (!canvas || !ctx) return;
    const width = canvas.width;
    const height = canvas.height;
    const text = effectiveText();
    const fontSize = Number(sizeRange.value);
    const family = fontSelect.value;
    const weight = state.bold ? 700 : 500;
    const style = state.italic ? 'italic ' : '';
    const font = `${style}${weight} ${fontSize}px "${family}", sans-serif`;
    ctx.clearRect(0, 0, width, height);
    if (!state.transparent) {
      ctx.fillStyle = background.value;
      ctx.fillRect(0, 0, width, height);
    }

    const inset = 74;
    const maxWidth = width - inset * 2;
    const lineHeight = fontSize * 1.28;
    const lines = [];
    ctx.font = font;

    for (const paragraph of (text || 'Your words go here.').split('\n')) {
      if (!paragraph) { lines.push(''); continue; }
      let line = '';
      for (const word of paragraph.split(/\s+/)) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      }
      lines.push(line);
    }

    const blockHeight = lines.length * lineHeight;
    let y = Math.max(inset + fontSize, (height - blockHeight) / 2 + fontSize * .78);
    ctx.font = font;
    ctx.fillStyle = ink.value;
    ctx.textAlign = state.align;
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.shadowColor = '#00000018';
    ctx.shadowBlur = 1;
    const x = state.align === 'left' ? inset : state.align === 'right' ? width - inset : width / 2;
    lines.forEach((line) => {
      ctx.fillText(line, x, y, maxWidth);
      y += lineHeight;
    });
    ctx.shadowBlur = 0;

    $('#char-count').textContent = `${input.value.length} / 240`;
    $('#size-value').textContent = `${fontSize} px`;
    $('#text-color-value').textContent = colorHex(ink.value);
    $('#font-preview').style.fontFamily = `"${family}", sans-serif`;
    $('#font-preview').style.fontWeight = state.bold ? '700' : '500';
    $('#font-preview').style.fontStyle = state.italic ? 'italic' : 'normal';
    $('#font-preview').textContent = family === 'DM Serif Display' ? 'A little more character' : 'The quick brown fox';
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function createExportCanvas(multiplier = 2) {
    const output = document.createElement('canvas');
    output.width = canvas.width * multiplier;
    output.height = canvas.height * multiplier;
    const out = output.getContext('2d');
    out.scale(multiplier, multiplier);
    if (format.value === 'jpeg' || state.transparent) {
      if (format.value === 'jpeg' && state.transparent) {
        out.fillStyle = '#ffffff';
        out.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
    out.drawImage(canvas, 0, 0);
    return output;
  }

  function downloadDesign() {
    const button = $('#download-button');
    button.disabled = true;
    button.querySelector('span').textContent = 'Preparing…';
    try {
      const output = createExportCanvas(2);
      const isJpeg = format.value === 'jpeg';
      output.toBlob((blob) => {
        button.disabled = false;
        button.querySelector('span').textContent = 'Download';
        if (!blob) {
          showToast('Could not create the image. Try a shorter text.');
          return;
        }
        downloadBlob(blob, `textcraft-${Date.now()}.${isJpeg ? 'jpg' : 'png'}`);
        showToast(isJpeg && state.transparent ? 'JPEG exported with a white background.' : `${isJpeg ? 'JPEG' : 'PNG'} ready — enjoy your design!`);
      }, isJpeg ? 'image/jpeg' : 'image/png', isJpeg ? .94 : undefined);
    } catch (error) {
      button.disabled = false;
      button.querySelector('span').textContent = 'Download';
      console.error('TextCraft export failed:', error);
      showToast('Export failed. Try reducing the text size.');
    }
  }

  function bindPressedToggle(id, key) {
    const button = $(id);
    button.addEventListener('click', () => {
      state[key] = !state[key];
      button.setAttribute('aria-pressed', String(state[key]));
      drawPreview();
    });
  }

  input.addEventListener('input', drawPreview);
  fontSelect.addEventListener('change', () => {
    document.fonts.ready.then(drawPreview);
    drawPreview();
  });
  sizeRange.addEventListener('input', drawPreview);
  ink.addEventListener('input', drawPreview);
  background.addEventListener('input', drawPreview);
  $('#download-button').addEventListener('click', downloadDesign);

  document.querySelectorAll('[data-color]').forEach((button) => {
    button.addEventListener('click', () => {
      ink.value = button.dataset.color;
      document.querySelectorAll('[data-color]').forEach((swatch) => swatch.classList.toggle('active', swatch === button));
      drawPreview();
    });
  });

  document.querySelectorAll('[data-align]').forEach((button) => {
    button.addEventListener('click', () => {
      state.align = button.dataset.align;
      document.querySelectorAll('[data-align]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      drawPreview();
    });
  });

  bindPressedToggle('#weight-toggle', 'bold');
  bindPressedToggle('#italic-toggle', 'italic');
  bindPressedToggle('#uppercase-toggle', 'uppercase');

  $('#transparent-toggle').addEventListener('click', (event) => {
    state.transparent = !state.transparent;
    event.currentTarget.setAttribute('aria-pressed', String(state.transparent));
    $('#artboard').classList.toggle('transparent', state.transparent);
    drawPreview();
  });

  $('#reset-button').addEventListener('click', () => {
    input.value = 'Make it matter.';
    fontSelect.value = 'DM Sans';
    sizeRange.value = '72';
    ink.value = '#f5efe6';
    background.value = '#222630';
    format.value = 'png';
    state.align = 'center';
    state.bold = false;
    state.italic = false;
    state.uppercase = false;
    state.transparent = false;
    document.querySelectorAll('[data-align]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.align === 'center')));
    [['#weight-toggle', 'bold'], ['#italic-toggle', 'italic'], ['#uppercase-toggle', 'uppercase']].forEach(([selector, key]) => $(selector).setAttribute('aria-pressed', 'false'));
    $('#transparent-toggle').setAttribute('aria-pressed', 'false');
    $('#artboard').classList.remove('transparent');
    document.querySelectorAll('[data-color]').forEach((button) => button.classList.toggle('active', button.dataset.color.toLowerCase() === ink.value));
    drawPreview();
    showToast('Canvas reset to its original design.');
  });

  drawPreview();
})();
