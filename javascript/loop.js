let tab = ["apple", "orange", "mango", 12]

/*for(let i=0;i<10;i++){
    console.log(i);
    console.log(tab[i])
}*/

for (let i = 0; i < 4; i++) {
    console.log("outer loop")
    for (let k = 3; k < 5; k++) {
        console.log("inner loop")
    }
}
for (j = 0; j < tab.length; j++) {
    console.log(tab[j])
}
//while loop 
ii = 10
/*while (ii < 20) {
    if (ii == 15) {
        ii++
        continue;
    }
    console.log(ii)

    ii++;
}*/
console.log("-------------------------------")
do {
    console.log(ii)
    ii++
} while (ii > 15) {

}