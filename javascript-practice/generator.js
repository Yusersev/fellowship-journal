for (let day = 1; day <= 7; day++) {
    if (day === 4) {
        console.log("Fuel finished");
        break;
    }

    console.log(`Day ${day}: generator on`);
}

for (let day = 1; day <= 7; day++) {
    if (day === 6) {
        console.log("Maintenance Required");
        break;
    }

    console.log(`Day ${day}: Generator on`);
}