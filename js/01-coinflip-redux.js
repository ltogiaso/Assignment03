let iCoinFlip;
let iNumFlips = window.prompt("How many flips would you like to execute?");

for (let i = 1; i <= iNumFlips; i++){

    let iFlip = Math.round(Math.random());
    // console.log("Flip " + i)

    if (iFlip > 0){
        console.log("Heads");
    }
    else {
        console.log("Tails");
    }

};