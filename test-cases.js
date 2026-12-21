// Additional local fixtures. Expected output comes from the exercise rules.
const extraTestCases = (() => {
  const cases = {};
  const numbers = text => text.split(/\s+/).map(Number);
  const sum = values => values.reduce((total, value) => total + value, 0);
  const range = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => first + i);
  const digits = n => Array.from(String(n), Number);
  const reverse = text => Array.from(text).reverse().join('');
  const factorial = n => range(1, n).reduce((total, value) => total * BigInt(value), 1n);
  const factors = n => range(1, n).filter(value => n % value === 0);
  const prime = n => n >= 2 && factors(n).length === 2;
  const vowels = word => (word.match(/[aeiou]/gi) || []).length;
  const prompts = id => Object.keys(questionPrompts[id]);

  function add(id, inputs, answer, prompt = questionPrompts[id] ? prompts(id)[0] : '') {
    cases[id] = inputs.map(input => ({ input: String(input), expected: prompt + answer(String(input)) }));
  }

  function numeric(id, inputs, answer, prompt) {
    add(id, inputs, input => answer(...numbers(input)), prompt);
  }

  function list(id, inputs, answer, prompt) {
    add(id, inputs, input => answer(numbers(input)), prompt);
  }

  function repeated(id, inputs, answer) {
    const [prompt] = prompts(id);
    list(id, inputs, values => prompt.repeat(values.length) + answer(values), '');
  }

  numeric('1-1', [-2, -13, 100], n => n + (n % 2 === 0 ? ' is even' : ' is odd'));
  numeric('1-2', [-1, 1, 100], n => n + (n < 0 ? ' is negative' : ' is positive'));
  numeric('1-3', ['19 2', '-7 -3', '-2 -7', '0 0'], (a, b) =>
    a === b ? 'The numbers are equal' : Math.max(a, b) + ' is larger');
  list('1-4', ['12 6 5', '2 7 11', '-9 -4 -6', '6 6 4', '0 0 0'], a => 'Largest: ' + Math.max(...a));
  numeric('1-5', [75, 90], n => n >= 90 ? 'Excellent' : 'Passed');

  numeric('2-1', [2, 8, 12], n => range(1, n).join(' '));
  numeric('2-2', [2, 8, 12], n => range(1, n).reverse().join(' '));
  numeric('2-3', [2, 8, 25], n => 'Sum: ' + n * (n + 1) / 2);
  numeric('2-4', [0, 1, -3, 10, 13], n => range(1, 10).map(i => n + ' x ' + i + ' = ' + n * i).join('\n'));
  numeric('2-5', [0, 1, 7, 20, -2], n => n < 0 ? 'Invalid input' : n + '! = ' + factorial(n));

  numeric('3-1', [2, 9, 12], n => range(1, n).join(' '));
  numeric('3-2', [2, 6, 12], n => range(0, n).reverse().join(' '));
  const sentinelInputs = ['0', '-4 0', '7 -7 0', '-1 -2 -3 0', '1 2 3 4 0'];
  const sumOutput = a => 'Sum: ' + sum(a);
  repeated('3-3', sentinelInputs, sumOutput);
  numeric('3-4', [0, 7, 10, 90000, 1234567890], n => 'Digits: ' + digits(n).length);
  numeric('3-5', [0, 7, 1200, 10901, 987654321], n => 'Reversed: ' + Number(reverse(String(n))));
  repeated('3-6', ['-5 -9 -3 -1', '0 -1', '9 4 9 -1', '0 2 17 -1'], a => 'Largest: ' + Math.max(...a.slice(0, -1)));
  numeric('3-7', ['5 0', '-2 3', '-3 4', '0 5', '2 -1'], (a, b) => b < 0 ? 'Invalid exponent' : 'Result: ' + a ** b);

  list('4-1', ['0', '1 0', '1 1 1 0', '1 1 1 1 0', '1 1 1 1 1 0'], a =>
    ('Menu\n1. Continue\n0. Exit\n' + prompts('4-1')[0]).repeat(a.length) + 'Goodbye', '');
  repeated('4-2', ['1', '0 2', '-5 3', '-3 -2 -1 9', '0 0 12'], a => 'Accepted: ' + a.at(-1));
  repeated('4-3', ['0', '100', '50', '-1 63', '101 -3 102 99'], a => 'Grade: ' + a.at(-1));
  list('4-4', ['0 7', '-2 -1 7', '8 8 7', '1 2 3 4 7'], a => {
    const [prompt] = prompts('4-4');
    return (prompt + 'Try again\n').repeat(a.length - 1) + prompt + 'Correct!';
  }, '');
  repeated('4-5', sentinelInputs, sumOutput);
  repeated('4-6', sentinelInputs, a => 'Positive values: ' + a.filter(n => n > 0).length);

  function menu(prompt, choices, input) {
    let result = '';
    for (let i = 0; input[i] !== 0;) {
      const [count, action] = choices[input[i++]];
      result += prompt + action(...input.slice(i, i + count)) + '\n';
      i += count;
    }
    return result + prompt + 'Goodbye';
  }

  list('4-7', ['0', '1 -4 4 0', '1 -7 -2 0', '1 0 0 0', '1 1 2 1 5 -7 0'], a => {
    const [choice, pair] = prompts('4-7');
    return menu(choice, { 1: [2, (x, y) => pair + 'Sum: ' + (x + y)] }, a);
  }, '');

  numeric('5-1', [0, 1, 2, 49], n => n + (prime(n) ? ' is prime' : ' is not prime'));
  numeric('5-2', [-4, 1, 3, 4, 29], n => n + (n >= 4 && !prime(n) ? ' is composite' : ' is not composite'));
  numeric('5-3', [1, 2, 13, 36, 60], n => 'Factors: ' + factors(n).join(' '));
  numeric('5-4', ['0 12', '9 0', '17 13', '15 15', '12 30'], (a, b) =>
    'GCD: ' + factors(Math.max(a, b)).filter(n => a % n === 0 && b % n === 0).at(-1));
  numeric('5-5', [1, 2, 3, 10, 15], n => {
    const values = [0, 1];
    while (values.length < n) values.push(values.at(-1) + values.at(-2));
    return values.slice(0, n).join(' ');
  });
  numeric('5-6', [1, 6, 12, 49, 496], n => n + (sum(factors(n)) === 2 * n ? ' is perfect' : ' is not perfect'));
  numeric('5-7', [100, 370, 371, 407, 999], n =>
    n + (sum(digits(n).map(d => d ** 3)) === n ? ' is an Armstrong number' : ' is not an Armstrong number'));

  numeric('6-1', [0, 8, 10001, 123456789, 999999999], n => 'Digit sum: ' + sum(digits(n)));
  numeric('6-2', [1, 9, 105, 11111, 99999], n => 'Digit product: ' + digits(n).reduce((a, b) => a * b, 1));
  add('6-3', [0, 7, 10, 12021, 12345], s => s + (s === reverse(s) ? ' is a palindrome' : ' is not a palindrome'));
  numeric('6-4', [0, 7, 2, 13579, 200468], n => 'Even digits: ' + digits(n).filter(d => d % 2 === 0).length);
  numeric('6-5', [0, 7, 10000, 123456789, 987654321], n => 'Largest digit: ' + Math.max(...digits(n)));

  const pairs = ['0 0', '5 -5', '-8 -3', '-2 6', '17 17'];
  numeric('8-1', pairs, (a, b) => 'Sum: ' + (a + b));
  numeric('8-2', pairs, (a, b) => 'Maximum: ' + Math.max(a, b));
  numeric('8-3', [-1, 0, 1, 5, 20], n => n < 0 ? 'Invalid input' : 'Factorial: ' + factorial(n));
  numeric('8-4', [0, 1, 2, 49, 97], n => 'Prime: ' + (prime(n) ? 'yes' : 'no'));
  numeric('8-5', [0, -40, 100, 37.5, -10.5], n => 'Fahrenheit: ' + (n * 9 / 5 + 32).toFixed(1));

  const arrays = ['0 0 0 0 0', '-5 -3 -7 -1 -9', '7 7 7 7 7', '10 1 2 3 4', '100 -100 50 -50 0'];
  add('9-1', arrays, s => s);
  list('9-2', arrays, sumOutput);
  list('9-3', arrays, a => 'Maximum: ' + Math.max(...a));
  list('9-4', arrays, a => 'Above average: ' + a.filter(n => n > sum(a) / a.length).length);
  list('9-5', arrays, a => a.reverse().join(' '));

  const words = ['C', 'AEIOU', 'rhythm', 'CProgramming', 'a'.repeat(99)];
  add('10-1', words, s => 'Word: ' + s);
  add('10-2', words, s => 'Length: ' + s.length);
  add('10-3', words, s => 'Vowels: ' + vowels(s));
  add('10-4', ['a a', 'a b', 'code coder', 'HELLO HELLO'], s => {
    const [a, b] = s.split(' ');
    return a === b ? 'The words are equal' : 'The words are different';
  });
  add('10-5', words, reverse);

  list('11-1', ['0', '1 0 0', '1 -3 0', '2 0 0', '2 6 1 4 0'], a => {
    const [choice, evenOdd, fact] = prompts('11-1');
    return menu(choice, {
      1: [1, n => evenOdd + (n % 2 === 0 ? 'Even' : 'Odd')],
      2: [1, n => fact + 'Factorial: ' + factorial(n)]
    }, a);
  }, '');
  numeric('11-2', ['-5 3', '2 2', '8 10', '20 30', '97 100'], (a, b) => range(a, b).filter(prime).join(' '));
  list('11-3', ['0 0 0 0 0', '100 100 100 100 100', '69 71 74 77 83', '95 20 20 20 20', '4 3 2 1 3'],
    a => 'Average: ' + (sum(a) / a.length).toFixed(1) + '\nHighest: ' + Math.max(...a));
  add('11-4', [0, 8, 10, 1001], s =>
    'Palindrome: ' + (s === reverse(s) ? 'yes' : 'no') + '\nDigit sum: ' + sum(digits(Number(s))));
  numeric('11-5', [1, 2, 3, 5, 8], n =>
    range(1, n).map(i => '*'.repeat(i)).join('\n') + '\nTotal stars: ' + n * (n + 1) / 2);

  numeric('finals-1', [1, 255, 65535], n => 'Binary: ' + n.toString(2), 'Enter a decimal value: ');
  add('finals-2', ['0', '1', '1111111111111111'], s => 'Decimal: ' + parseInt(s, 2), 'Enter binary digits: ');
  list('finals-3', ['100\n-1', '0\n0\n-1', '1\n2\n2\n-1'], values =>
    'Enter score (-1 to stop): '.repeat(values.length) + 'Average: ' +
    (sum(values.slice(0, -1)) / (values.length - 1)).toFixed(1));
  numeric('finals-4', [4, 5, 8], n =>
    range(1, n).map(row => range(1, n).map(col => (row + col) % 2 === 0 ? 'X' : 'O').join(' ')).join('\n'), 'Enter grid size: ');
  list('finals-5', ['9\n1 2 3 4 9', '0\n1 0 0 0 0', '7\n7 7 7 7 7'], ([target, ...a]) =>
    'Enter target: Enter five values: First position: ' + (a.indexOf(target) + 1));
  list('finals-6', ['1 2 3 4 5', '0 0 0 0 0', '100 99 -100 -3 98'], a =>
    'Positive even sum: ' + sum(a.filter(n => n > 0 && n % 2 === 0)), 'Enter five integers: ');
  list('finals-7', ['8 8 8 8 8', '5 0 -2 8 -9', '0 0 0 0 1'], a =>
    'Rotated: ' + [a.at(-1), ...a.slice(0, -1)].join(' '), 'Enter five values: ');
  add('finals-8', [-1, 99], () => 'Invalid level', 'Enter level code: ');
  add('finals-9', ['b', 'aAaA', 'a'.repeat(40)], s => 'Vowels: ' + vowels(s), 'Enter a word: ');
  numeric('finals-10', [2, 6, 10], n =>
    range(0, n - 1).map(row => range(0, row).map(col =>
      factorial(row) / (factorial(col) * factorial(row - col))).join(' ')).join('\n'), 'Enter row count: ');

  return cases;
})();

const patternTestRows = [5, 3, 8, 4, 10, 12];

function builtInTestCases(item) {
  if (item.pattern) {
    return patternTestRows.map((rows, i) => {
      const shape = renderPattern(item.pattern, rows);
      const prompt = 'Enter the number of rows: ';
      return {
        input: String(rows),
        expected: prompt + shape,
        transcript: i < 3 ? prompt + rows + '\n' + shape : undefined
      };
    });
  }
  const examples = item.cases || questionExamples[item.id].map(([input, expected, transcript]) => ({ input, expected, transcript }));
  return [...examples, ...extraTestCases[item.id]];
}

const finalsInputPrompts = [
  { 'Enter a decimal value: ': 1 },
  { 'Enter binary digits: ': 1 },
  { 'Enter score (-1 to stop): ': 1 },
  { 'Enter grid size: ': 1 },
  { 'Enter target: ': 1, 'Enter five values: ': 5 },
  { 'Enter five integers: ': 5 },
  { 'Enter five values: ': 5 },
  { 'Enter level code: ': 1 },
  { 'Enter a word: ': 1 },
  { 'Enter row count: ': 1 }
];

function formatCaseTranscript(item, test, stdout) {
  const output = stdout.replace(/\r\n/g, '\n');
  if (test.transcript && output.replace(/\n$/, '') === test.expected.replace(/\n$/, '')) return test.transcript;
  const prompts = item.pattern ? { 'Enter the number of rows: ': 1 } :
    item.bundled ? finalsInputPrompts[Number(item.id.split('-')[1]) - 1] : questionPrompts[item.id];
  if (!prompts || !test.input.trim()) return output;

  const escapedPrompts = Object.keys(prompts).map(prompt => prompt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const tokens = test.input.trim().split(/\s+/);
  const matcher = new RegExp(escapedPrompts.join('|'), 'g');
  const expectedPrompts = Array.from(test.expected.matchAll(matcher), match => match[0]);
  const actualPrompts = Array.from(output.matchAll(matcher), match => match[0]);
  if (expectedPrompts.length !== actualPrompts.length ||
      expectedPrompts.some((prompt, i) => actualPrompts[i] !== prompt) ||
      actualPrompts.reduce((total, prompt) => total + prompts[prompt], 0) !== tokens.length) return output;

  let offset = 0;
  return output.replace(matcher, prompt => {
    const end = offset + prompts[prompt];
    const entered = tokens.slice(offset, end).join(' ');
    offset = end;
    return prompt + entered + '\n';
  });
}
