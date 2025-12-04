import * as fs from 'fs';
import * as path from 'path';

describe('CSS Properties Tests', () => {
  let css: string;
  let html: string;

  beforeAll(() => {
    css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
    html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  });

  test('background color is #000000', () => {
    expect(css).toContain('background-color: #000000');
  });

  test('text color is #33FF33', () => {
    expect(css).toContain('color: #33FF33');
  });

  test('font-family includes monospace', () => {
    expect(css).toMatch(/font-family:.*monospace/i);
  });

  test('scanline overlay element exists', () => {
    expect(html).toContain('class="scanlines"');
  });

  test('glitch animation is defined', () => {
    expect(css).toContain('@keyframes glitch');
  });
});
