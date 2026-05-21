// TODO: Create an array called numbers with values 1 through 5
const numbers = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

let count = 5;
while (count >= 1) {
  console.log(count);
  count--;
}

for (const n of numbers) {
  if (n % 2 === 0) {
    console.log(n);
  }
}

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log("Sum:", sum);
