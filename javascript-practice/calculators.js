// 1. Calculate price including VAT
function addVat(price) {
    return price + (price * 7.5 / 100);
}

// 2. Calculate cost per GB
function costPerGb(price, gb) {
    return price / gb;
}

// 3. Calculate remaining airtime balance
function airtimeLeft(balance, minutes, rate) {
    return balance - (minutes * rate);
}


// Testing addVat()
console.log(`Price with VAT: ₦${addVat(2000)}`);
console.log(`Price with VAT: ₦${addVat(5000)}`);


// Testing costPerGb()
console.log(`Cost per GB: ₦${costPerGb(5000, 10)}`);
console.log(`Cost per GB: ₦${costPerGb(12000, 20)}`);


// Testing airtimeLeft()
console.log(`Remaining airtime: ₦${airtimeLeft(2000, 5, 100)}`);
console.log(`Remaining airtime: ₦${airtimeLeft(5000, 10, 150)}`);