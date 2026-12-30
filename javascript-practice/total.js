const expenses = [500, 1200, 800, 1500, 1000, 2000];

let total = 0;

for (const expense of expenses) {
    total = total + expense;
}

console.log(`Total expenses: ₦${total}`);