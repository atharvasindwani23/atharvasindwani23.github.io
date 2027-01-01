// The guide, stroke matcher and accessible D-pad sequence share one definition.
export const symbols = {
  line: { name: 'Line', points: [[8, 50], [92, 50]], keys: ['right'], color: '#70e9ff' },
  vertical: { name: 'Vertical', points: [[50, 10], [50, 90]], keys: ['down'], color: '#ff9ad6' },
  valley: { name: 'V', points: [[10, 14], [50, 88], [90, 14]], keys: ['down', 'up'], color: '#7dfabb' },
  peak: { name: 'Peak', points: [[10, 86], [50, 12], [90, 86]], keys: ['up', 'down'], color: '#cca6ff' },
  bolt: { name: 'Lightning', points: [[71, 7], [26, 53], [74, 47], [29, 93]], keys: ['down', 'right', 'down'], color: '#ffe16b' },
};

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// Sample by distance, not event count. A quick swipe with a mouse should
// score the same as a slow finger trace, even with pauses at the corners.
function sample(points) {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + distance(points[i], points[i - 1]));
  }
  const result = [points[0]];
  let end = 1;
  for (let i = 1; i < 32; i++) {
    const offset = lengths.at(-1) * i / 32;
    while (lengths[end] < offset) end++;
    const a = points[end - 1], b = points[end];
    const fraction = (offset - lengths[end - 1]) / (lengths[end] - lengths[end - 1]);
    result.push([a[0] + (b[0] - a[0]) * fraction, a[1] + (b[1] - a[1]) * fraction]);
  }
  result.push(points.at(-1));
  return result;
}

function bounds(points) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const left = Math.min(...xs), top = Math.min(...ys);
  return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

function normalize(points, { left, top, width, height }) {
  return sample(points.map(([x, y]) => [(x - left) / width, (y - top) / height]));
}

export function matchesSymbol(points, symbol) {
  if (points.length < 2) return false;
  const box = bounds(points);
  const { width, height } = box;
  const size = Math.max(width, height);
  if (size < 18) return false;
  const length = points.reduce((sum, p, i) => i ? sum + distance(points[i - 1], p) : sum, 0);
  if (symbol.points.length === 2) {
    const horizontal = symbol === symbols.line;
    const axis = horizontal ? 0 : 1;
    return (horizontal ? height : width) < size * .38 &&
      Math.abs(points.at(-1)[axis] - points[0][axis]) > size * .78 && length < size * 1.6;
  }
  if (Math.min(width, height) < size * .2 || length > size * 4.4) return false;
  const stroke = normalize(points, box);
  const guide = normalize(symbol.points, bounds(symbol.points));
  // Drawing from either end is valid. Reject diagonals posing as lightning.
  if (symbol === symbols.bolt && length < Math.hypot(width, height) * 1.23) return false;
  const error = path => path.reduce((sum, p, i) => sum + distance(p, guide[i]), 0) / path.length;
  return Math.min(error(stroke), error(stroke.reverse())) < .2;
}
