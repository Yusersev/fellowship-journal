const members = 10;
const contribution = 5000;

for (let week = 1; week <= members; week++) {
    console.log(`Week ${week}: Member ${week} collects`);
}

const totalPot = members * contribution;

console.log(`Total Ajo pot: ₦${totalPot.toLocaleString()}`);

