// Number of Prices

const prices = [1200, 850, 2500, 400, 1800, 650, 3200, 950];

console.log(`Number of prices: ${prices.length}`);
console.log(`First price: ₦${prices[0]}`);
console.log(`Last price: ₦${prices[prices.length - 1]}`);

// Cheapest and Most Expensice Price

const sortedPrices = [...prices];

sortedPrices.sort((a, b) => a - b);

console.log(`Cheapest price: ₦${sortedPrices[0]}`);
console.log(`Most expensive price: ₦${sortedPrices[sortedPrices.length - 1]}`);

// Total and Average of Prices

const total = prices.reduce((sum, price) => sum + price, 0);

const average = total / prices.length;

console.log(`Total price: ₦${total}`);
console.log(`Average price: ₦${average}`);

// Price within Budget

const budgetPrices = prices.filter((price) => price <= 1000);

console.log("Prices within ₦1,000 budget:", budgetPrices);

const firstExpensivePrice = prices.find((price) => price > 2000);

console.log(`First price above ₦2,000: ₦${firstExpensivePrice}`);

// DIscounted Prices

const discountedPrices = prices.map((price) => price * 0.9);

console.log("Discounted prices:", discountedPrices);