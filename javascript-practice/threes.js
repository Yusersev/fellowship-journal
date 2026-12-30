let count = 0;

for (let number = 1; number <= 100; number++) {
    if (number % 3 === 0) {
        count++;
    }
}

console.log(`Numbers divisible by 3: ${count}`);