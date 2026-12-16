# Life Simulator Games · Story path counter

A standalone companion to [Life Simulator Games](https://lifesimulatorgames.com/).

Count routes through a choice-based story and see how quickly the playtesting workload grows.

![Story path counter cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

Two jobs, three possible cities and two decisions about moving produce twelve routes. If all routes share one ending, you still have twelve histories to test. The calculation assumes every route at the same depth has the same number of choices. BigInt keeps large products exact.

| Input | Example |
| --- | --- |
| Number of choices at each chapter | `2, 3, 2` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('2, 3, 2');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.
