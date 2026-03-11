const calculate = (numbers = []) => {

let sum = numbers.reduce((total, num) => total + num, 0);

let max = Math.max(...numbers);

let [first, ...rest] = numbers;

let last = numbers[numbers.length - 1];

return {sum, max, first, last};

};

console.log(calculate([5, 10, 15, 20]));