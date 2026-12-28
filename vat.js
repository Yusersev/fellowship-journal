const price = 12000;
const vatRate = 7.5;

const vatAmount = price * (vatRate / 100);
const totalPrice = price + vatAmount;

console.log(`Original price: ₦${price}`);
console.log(`VAT amount: ₦${vatAmount}`);
console.log(`Total price: ₦${totalPrice}`);