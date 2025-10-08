let iCoinFlip;
let iHeadsStreak = 0;

do {

    
    iCoinFlip = Math.round(Math.random());
    
    if (iCoinFlip === 0){
        console.log("Heads");
        iHeadsStreak++;
    }
    else {
        console.log("Tails");
    }

} while (iCoinFlip === 0);

// console.log("You got a streak of " + iHeadsStreak + " Heads flips before you got Tails.")