let balance = 2000;
let calls = 0;

while (balance >= 250) {
    balance = balance - 250;
    calls++;
}

console.log(`Calls made: ${calls} calls`);
console.log(`Left: ₦${balance}`);