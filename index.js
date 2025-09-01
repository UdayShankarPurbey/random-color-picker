// Supported formats
const SUPPORTED_FORMATS = ['hex', 'rgb', 'rgba', 'hsl', 'hsla'];

// Random int in range
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Random float with fixed decimals
function getRandomFloat(min, max, decimals = 2) {
  return +(Math.random() * (max - min) + min).toFixed(decimals);
}

// Generate HEX color
function getRandomHexColor() {
  const r = getRandomInt(0, 255).toString(16).padStart(2, '0');
  const g = getRandomInt(0, 255).toString(16).padStart(2, '0');
  const b = getRandomInt(0, 255).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

// Generate RGB color
function getRandomRgbColor() {
  const r = getRandomInt(0, 255);
  const g = getRandomInt(0, 255);
  const b = getRandomInt(0, 255);
  return `rgb(${r}, ${g}, ${b})`;
}

// Generate RGBA color
function getRandomRgbaColor() {
  const r = getRandomInt(0, 255);
  const g = getRandomInt(0, 255);
  const b = getRandomInt(0, 255);
  const a = getRandomFloat(0.1, 1);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

// Generate HSL color
function getRandomHslColor() {
  const h = getRandomInt(0, 360);
  const s = getRandomInt(30, 100);
  const l = getRandomInt(30, 90);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// Generate HSLA color
function getRandomHslaColor() {
  const h = getRandomInt(0, 360);
  const s = getRandomInt(30, 100);
  const l = getRandomInt(30, 90);
  const a = getRandomFloat(0.1, 1);
  return `hsla(${h}, ${s}%, ${l}%, ${a})`;
}

// Generate array of random colors
function getRandomColorsArray(count = 5, format = 'hex') {
  const result = [];
  const fmt = format.toLowerCase();

  if (!SUPPORTED_FORMATS.includes(fmt)) {
    throw new Error(
      `Unsupported format "${format}". Supported formats: ${SUPPORTED_FORMATS.join(', ')}`
    );
  }

  for (let i = 0; i < count; i++) {
    switch (fmt) {
      case 'rgb':
        result.push(getRandomRgbColor());
        break;
      case 'rgba':
        result.push(getRandomRgbaColor());
        break;
      case 'hsl':
        result.push(getRandomHslColor());
        break;
      case 'hsla':
        result.push(getRandomHslaColor());
        break;
      case 'hex':
      default:
        result.push(getRandomHexColor());
        break;
    }
  }

  return result;
}

// Export functions
module.exports = {
  getRandomHexColor,
  getRandomRgbColor,
  getRandomRgbaColor,
  getRandomHslColor,
  getRandomHslaColor,
  getRandomColorsArray,
  SUPPORTED_FORMATS,
};
