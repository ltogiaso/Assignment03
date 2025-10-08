let iSymbolCounter = 7;
let strStringPrint = "";


for (let i = 0; i < iSymbolCounter; i++){

    for (let j = 0; j <= i; j++){
        strStringPrint = strStringPrint + "#";
    }
    console.log(strStringPrint);
    strStringPrint = "";

}