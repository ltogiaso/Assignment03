
let strString2Print = "";

for (let i = 0; i <= 100; i++){


    if (i % 3 === 0 || i % 5 === 0){
        if (i % 3 === 0){
            strString2Print = strString2Print + "Marco! ";
        }
        if (i % 5 === 0) {
            strString2Print = strString2Print + "Polo!";
        }
        console.log(strString2Print);
    }
    else {
        console.log(i);
    }
    strString2Print = "";

}