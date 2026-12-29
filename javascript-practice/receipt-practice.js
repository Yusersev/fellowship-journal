const rice = 3000;
const beans = 2000;
const oil = 1500;

const subtotal = rice + beans + oil;
const vat = subtotal * 0.075;
const total = subtotal + vat;

console.log(`Subtotal: ₦${subtotal}`);
console.log(`VAT: ₦${vat}`);
console.log(`Total: ₦${total}`);