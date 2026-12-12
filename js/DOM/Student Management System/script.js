//1
let main = document.getElementById("main-title");
main.textContent = "My Student Dashboard";
//2
let sutdent = document.querySelector(".student");
sutdent.style.backgroundColor="lightblue"
//4
let studnets = document.querySelectorAll(".name");
studnets.forEach(function(name){
    console.log(name.textContent)
    name.style.color = "red";
});
//5
let score = document.querySelectorAll(".score");
score.forEach(function(number){
let point = Number(number.textContent.replace("Score:", "").trim());
    if (point > 90 ) {
    number.style.color = "green"
}
else{
    number.style.color = "red"
}
})

//6
let ages = document.querySelectorAll(".age");

ages.forEach(function(age) {

    age.style.fontSize = "20px";
    age.style.color = "gray";

});
//7
let students = document.querySelectorAll(".student");

students.forEach(function(student) {

    student.style.borderRadius = "15px";
    student.style.padding = "20px";

});
//8
let names = document.querySelectorAll(".name");

let newNames = ["Munkh", "Temuulen", "Anar"];

names.forEach(function(name, index) {

    if (index < 3) {
        name.textContent = newNames[index];
    }

});
//9


let search = document.querySelector("#search");

search.addEventListener("input", function() {

    let value = search.value.toLowerCase();

    students.forEach(function(student) {

        let name = student.querySelector(".name").textContent.toLowerCase();

        if (name.includes(value)) {
            student.style.display = "";
        }
        else {
            student.style.display = "none";
        }

    });

});
//10


console.log("Total Students: " + students.length);

console.log("Student Names:");

students.forEach(function(student) {

    let name = student.querySelector(".name");

    console.log(name.textContent);

});
