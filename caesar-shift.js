// Step 1: Generate a decimal number between 0 (inclusive) and 1 (exclusive).
const randomDecimal = Math.random();

// Step 2: Determine the desired range of numbers for our secret shift value, which is between 3 and 33.
const min = 3;
const max = 33;
const range = (max - min) + 1;

// Question 1: Why did we add 1 to the difference between 33 and 3?
// We add 1 because the range is inclusive of both the minimum (3) and the maximum (33). The simple difference (33 - 3 = 30) only accounts for 30 values, but including both endpoints means there are 31 possible values (3, 4, ..., 32, 33).

// Step 3: Using the random decimal number generated in Step 1, adjust its value to fit within the desired range determined in Step 2.
let randomShiftValue = randomDecimal * range;

// Question 2: How does multiplying randomDecimal by range help us get a number within our desired range?
// Multiplying a decimal between [0, 1) by 'range' (31) scales the number to fit into the size of our desired range, resulting in a number between [0, 31).

// Step 4: Round down the decimal number obtained in Step 3 to get a whole integer.
let randomInt = Math.floor(randomShiftValue);

// Question 3: Why do we use the Math.floor() function instead of other rounding methods like Math.round()?
// We use Math.floor() to consistently round down to the nearest whole number. This ensures our value stays within the correct, predictable range of [0, 30]. Using Math.round() would sometimes round up (e.g., 30.5 to 31), which would push the final shiftValue out of the desired [3, 33] range.

// Step 5: Adjust the integer obtained in Step 4 to fit within the range of 3 to 33, inclusive.
const finalShiftValue = randomInt + min;

// Question 4: How does adding 3 to randomInt ensure that our final shiftValue is between 3 and 33?
// The 'randomInt' is currently in the range [0, 30]. By adding the minimum value (3), we mathematically shift that entire range up by 3, transforming [0, 30] into the final required range of [3, 33].

// You can test the result!
console.log(`Generated Random Shift Value: ${finalShiftValue}`);
