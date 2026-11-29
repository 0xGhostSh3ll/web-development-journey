//1 
const age =66;
if (age<18){
    console.log("child")
}else if (18<=age && age<=64){
    console.log("nasand hursen")
}else{
    console.log("ahmad nastan")
} 
//2 
const number =13;
if(number%2 ===0){
    console.lof("Tegsh")
} else {
    console.log("sondgoi")
}
const readline = require("readline");//readline бол Node.js-д суугдсан бэлэн модуль (бусдын бичсэн код). require() нь түүнийг өөрийн файл руу "авч ирдэг". Үүнийг хийхгүй бол гараас унших боломжгүй

const rl = readline.createInterface({//Гараас оруулах, дэлгэцэнд гаргах суваг үүсгэж байна. Үүнийг rl гэсэн хувьсагчид хадгалсан. Дараа нь rl.question(), rl.close() гэж ашиглана.
  input: process.stdin,//input нь мэдээллийг хаанаас авахыг зааж байна. process.stdin гэдэг нь "standard input", өөрөөр хэлбэл гар (keyboard).
  output: process.stdout,//output нь асуулт зэргийг хаана харуулахыг зааж байна. process.stdout гэдэг нь "standard output", өөрөөр хэлбэл terminal-ын дэлгэц.
});

const name = prompt("Нэрээ оруулна уу:");//prompt("...") нь browser дээр жижиг цонх гаргаж, хэрэглэгчээс текст авдаг.
console.log(name);//onsole.log(name) нь тэр утгыг хэвлэнэ. Бичсэн утга name хувьсагчид орно. Cancel дарвал null болно. 