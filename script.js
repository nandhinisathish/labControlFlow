let plantsAtStart = 20;
let radiusOfGarden = 5;
let area2PlantsTake = 0.8;
let totalPlantCount;
const pi = 3.1415;
let areaTakenCurrentWeek;
let gardenAreaTake7day;
let totalArea = pi * radiusOfGarden * radiusOfGarden;
let week;


totalPlantCount = plantsAtStart * 2;
console.log(`totalPlantCount = ${totalPlantCount}`);


gardenAreaTake7day = totalPlantCount  * 0.8;
console.log(`gardenAreaTake7day = ${gardenAreaTake7day}`);

let percent = (gardenAreaTake7day /totalArea)*100;


endOfweek1 = areaTakenCurrentWeek;
console.log(`endOfweek1 = ${endOfweek1}`);


if (percent > 80) {
    console.log(`pruned`)
} else if ((endOfweek1 > 50) &&(endOfweek1 < 80)){

        console.log(`monitored`)
    
} else if (endOfweek1 < 50) {
    console.log(`planted`)
}