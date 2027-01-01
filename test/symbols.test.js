import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesSymbol, symbols } from '../src/games/symbols.js';

function recognized(path) {
  return Object.keys(symbols).filter(key => matchesSymbol(path, symbols[key]));
}

test('every guide works in either direction at different drawing scales', () => {
  for (const [key, symbol] of Object.entries(symbols)) {
    for (const scale of [.5, 1, 3]) {
      const points = symbol.points.map(([x, y]) => [x * scale + 12, y * scale + 20]);
      assert.deepEqual(recognized(points), [key]);
      assert.deepEqual(recognized(points.reverse()), [key]);
    }
  }
});

test('uneven, imperfect hand-drawn paths match their intended symbol', () => {
  const strokes = {
    line: [[0, 10], [40, 15], [94, 2]],
    vertical: [[5, 5], [9, 35], [1, 77]],
    peak: [[1, 65], [58, 6], [110, 75]],
    valley: [[6, 5], [24, 49], [51, 87], [87, 8]],
    bolt: [[66, 5], [19, 60], [65, 43], [31, 92]],
  };
  for (const [name, path] of Object.entries(strokes)) {
    assert.deepEqual(recognized(path), [name]);
  }
});

test('taps, tiny motions, diagonals, loops and backtracking cannot attack', () => {
  for (const stroke of [
    [], [[5, 3]], [[10, 5], [15, 5]], [[0, 120], [110, 8]],
    [[0, 50], [50, 0], [100, 50], [50, 100], [0, 50]],
    [[0, 0], [100, 0], [0, 0], [100, 0]],
  ]) assert.deepEqual(recognized(stroke), []);
});
