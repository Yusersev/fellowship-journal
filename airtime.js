const airtime = 1000;
const costPerMinute = 15;
const callDuration = 12;

const callCost = costPerMinute * callDuration;
const remainingAirtime = airtime - callCost;

console.log(`Your remaining airtime is ₦${remainingAirtime}`);