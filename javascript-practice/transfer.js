const transferFee = (amount) => {
    if (amount <= 5000) return 10;
    if (amount <= 50000) return 25;
    return 50;
};

function totalDebit(amount) {
    return amount + transferFee(amount);
}

// Test transferFee()
console.log(`Fee for ₦5,000: ₦${transferFee(5000)}`);
console.log(`Fee for ₦5,001: ₦${transferFee(5001)}`);
console.log(`Fee for ₦60,000: ₦${transferFee(60000)}`);

// Test totalDebit()
console.log(`Total debit for ₦20,000: ₦${totalDebit(20000)}`);


// Bonus Code to test my understanding

function isRushHour(hour) {
    if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 18)) {
        return true;
    }

    return false;
}

console.log(`Is 8 AM rush hour? ${isRushHour(8)}`);
console.log(`Is 2 PM rush hour? ${isRushHour(14)}`);
console.log(`Is 5 PM rush hour? ${isRushHour(17)}`);