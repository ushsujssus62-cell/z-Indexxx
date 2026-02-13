// 1. Bizda raqamlar yozilgan ro'yxat (massiv) bor
// const raqamlar = [12, 45, 67, 88, 1, 45, 76, 82];

// 2. Savatda nechta son borligini sanaymiz (bu yerda 8 ta)
// console.log(raqamlar.length);

// 3. Juft sonlar uchun bo'sh "quti" tayyorlab qo'yamiz
// const juftSon = [];

// 4. Toq sonlar uchun ham alohida bo'sh "quti" tayyorlaymiz
// const toqSon = [];

// 5. Endi bittadan sonlarni olib tekshirishni boshlaymiz (Tsikl)
// Bu "savatdagi birinchi sondan oxirgisigacha qarab chiq" degani
// for (let index = 0; index < raqamlar.length; index++) {

    // 6. AGAR sonni 2 ga bo'lganda qoldiq qolmasa (ya'ni u juft bo'lsa)
    // if (raqamlar[index] % 2 === 0) {
    //     // Uni juft sonlar qutisiga solamiz
    //     juftSon.push(raqamlar[index])
    // } 
    // 7. AKS HOLDA (ya'ni qoldiq qolsa - u toq son)
//     else {
//         // Uni toq sonlar qutisiga solamiz
//         toqSon.push(raqamlar[index])
//     }

// }

// 8. Oxirida ikkala qutimizda qanday sonlar yig'ilganini ko'ramiz
// console.log(
//     `
//     Juft sonlar: ${juftSon}
//     Toq sonlar: ${toqSon}
//     `
// );


// const ism = prompt("Ismingizni kiriting 😊")
// const result = ism.split("").reverse().join("")
// console.log(result);

const userName = +prompt("Hafta kuni")

switch(userName){
    case 1:
        console.log("Dushanba");
        break;
    case 2:
        console.log("Seshanba");
        break;
    case 3:
        console.log("Chorshanba");
        break;
    case 4:
        console.log("Payshanba");
        break;
    case 5:
        console.log("Juma");
        break;
    case 6:
        console.log("Shanba");
        break;
    case 7:
        console.log("Yakshanbi");
        break;
    default:
        console.log("Boshqa hafta kuni yoq");
        break;
        
 }               





