/*MIT TASK D : 

Shunday function tuzing, u 2ta string parametr ega bolsin, 
hamda agar har ikkala string bir hil 
harflardan iborat bolsa true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
*/
 // yechimi:
 function checkContent(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let first = str1.split("").sort().join("");
    let second=  str2.split("").sort().join("");
    console.log(first, second);

    if (first === second) {
        return true;
    }else {
        return false;
    }
} 
    console.log(checkContent("Olloyor", "royollO"));




/*MITASK-C 

Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, 
hamda classning 3ta methodi bolsin, biri qoldiq, 
biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non,
 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non,
  5ta lagmon va 6ta cola mavjud!

  yechimi:

class Shop {
    constructor(non, lagmon, cola) {
        this.non = non;
        this.lagmon = lagmon;
        this.cola = cola;
    }

    qoldiq() {
        let vaqt = new Date().toLocaleTimeString();

        console.log(`Hozir ${vaqt} da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`);
    }

    sotish(mahsulot, son) {
        if (mahsulot === "non") {
            this.non -= son;
        } else if (mahsulot === "lagmon") {
            this.lagmon -= son;
        } else if (mahsulot === "cola") {
            this.cola -= son;
        }

        console.log("Sotish vaqti:", new Date().toLocaleTimeString());
    }

    qabul(mahsulot, son) {
        if (mahsulot === "non") {
            this.non += son;
        } else if (mahsulot === "lagmon") {
            this.lagmon += son;
        } else if (mahsulot === "cola") {
            this.cola += son;
        }

        console.log("Qabul qilish vaqti:", new Date().toLocaleTimeString());
    }
}

const shop = new Shop(4, 5, 2);

shop.qoldiq();

shop.sotish("non", 3);

shop.qabul("cola", 4);

shop.qoldiq();
*/











/* MIT TASK B
   sharti:Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
    yechimi:
*/
//1-usul:
/* function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if ("0123456789".includes(str[i])) {
            count++;
        }
    }

    return count;
}
let result = countDigits("Olma8282828909");

console.log(result);
console.log(countDigits("ad2a54y79wet0sfgb9"));


// 2-usul:
function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] >= "0" && str[i] <= "9") {
            count++;
        }
    }

    return count;
}

console.log(countDigits("hello3222"));

*/




//MIT TASK A

// sharti:
// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

//  masalani yechimi:
/*
function countLetter(letter, word) {
    let count = 0;
    for (let i = 0; i < word.length; i++) {
            if (word[i] === letter) {
        count++
    }}
    return count;
}
let result = countLetter('a', 'banana');
console.log(result);

let result2 = countLetter('r', 'raracosta');
console.log(result2);  

console.log(countLetter("e", "engineer"));
*/



//console.log("Jack Ma maslahatlari");

const list = [
    "yaxshi talaba boling", // 0-20
    "togri boshliq tanlang va koproq hato qiling", // 20-30
    "uzingizga ishlashingizni boshlang", // 30-40
    "siz kuchli bolgan narsalarni qiling", // 40-50
    "yoshlarga investitsiya qiling", // 50-60
    "endi dam oling, foydasi yoq endi" // 60
];

/*
function maslahatBering(a, callback) {
    if (typeof a !== "number") {
        callback("insert a number", null);
    }
    else if (a <= 20) callback(null, list[0]);
    else if (a > 20 && a <= 30) callback(null, list[1]);
    else if (a > 30 && a <= 40) callback(null, list[2]);
    else if (a > 40 && a <= 50) callback(null, list[3]);
    else if (a > 50 && a <= 60) callback(null, list[4]);
    else {
        setTimeout(function () {
            callback(null, list[5]);
        }, 4000);
    }
}

console.log("passed here 0");

maslahatBering(65, (err, data) => {
    if (err) console.log("ERROR:", err);
    else {
        console.log("javob:", data);
    }
});

console.log("passed here 1"); */




//Async function
/*
async function maslahatBering(a) {
    if (typeof a !== "number") throw new Error("insert a number");
    else if (a <= 20) return list[0];
    else if (a > 20 && a <= 30) return list[1];
    else if (a > 30 && a <= 40) return list[2];
    else if (a > 40 && a <= 50) return list[3];
    else if (a > 50 && a <= 60) return list[4];
    else {
        return list[5];
        // setTimeout(function () {
        //     return list[5];
        // }, 5000);
    }
}

// call via then/catch
console.log("passed here 0");

maslahatBering(65)
    .then((data) => {
        console.log("javob:", data);
    })
    .catch((err) => {
        console.log("ERROR:", err);
    });

console.log("passed here 1");


 // call via async/await
async function run() {
    let javob = await maslahatBering(20);
    console.log(javob);

    javob = await maslahatBering(31);
    console.log(javob);

    javob = await maslahatBering(41);
    console.log(javob);
}

run();


function natijaniChiqar(data) {
    console.log(data);
}
function hisobla(a, callback) {
    callback(a + 10);
}
hisobla(11, natijaniChiqar);

console.log("I am learning");
setTimeout(() => {
    console.log("Javascript")
},3000);
console.log("I am learning");


console.log("========");

function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
    if("0123456789" .includes(str[i])) {
    count++;
}
    }
    return count;
  
}
let result = countDigits('hello3222');
setTimeout(() => {
    console.log(result);

}, 3000);


console.log('========='); */