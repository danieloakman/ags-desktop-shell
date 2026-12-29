import { describe, expect, test } from 'bun:test';
import { hasLayer, layerEventVisibility } from './layers';

describe('hasLayer', () => {
  const layers = {
    'eDP-1': { levels: { '0': [{ namespace: 'hyprpaper' }], '2': [{ namespace: 'wvkbd' }] } },
  };

  test('finds a mapped surface on any level', () => {
    expect(hasLayer(layers, 'wvkbd')).toBe(true);
  });

  test('is false when the surface is not mapped', () => {
    expect(hasLayer(layers, 'bar')).toBe(false);
    expect(hasLayer({}, 'wvkbd')).toBe(false);
  });
});

describe('layerEventVisibility', () => {
  test('follows open and close of the namespace', () => {
    expect(layerEventVisibility('openlayer', 'wvkbd', 'wvkbd')).toBe(true);
    expect(layerEventVisibility('closelayer', 'wvkbd', 'wvkbd')).toBe(false);
  });

  test('ignores other layers and events', () => {
    expect(layerEventVisibility('openlayer', 'rofi', 'wvkbd')).toBeNull();
    expect(layerEventVisibility('activewindow', 'wvkbd', 'wvkbd')).toBeNull();
  });
});
