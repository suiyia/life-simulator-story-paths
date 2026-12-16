'use strict';

// Accept decimal quantities and reject empty fields or oversized lists.
function list(input) {
  const fields = input.split(',');
  if (fields.length > 100) throw Error('Use up to 100 values.');
  return fields.map((token) => {
    const s = token.trim();
    if (
      !/^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(s) ||
      Number(s) <= 0 ||
      Number(s) > 1000000
    )
      throw Error(
        'Use positive decimals up to 1000000 with at most three decimal places.',
      );
    return Number(s);
  });
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Count routes through a choice-based story and see how quickly the playtesting workload grows.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const counts = list(input);
  if (!counts.every(Number.isInteger))
    throw Error('Each chapter needs a whole number of choices.');
  let paths = 1n;
  const rows = counts.map((n, i) => {
    const previous = paths;
    paths *= BigInt(n);
    return [String(i + 1), String(n), String(paths), String(paths - previous)];
  });
  return result(
    String(paths),
    'Distinct routes · shared endings are possible',
    ['Chapter', 'Choices', 'Routes', 'Added'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
