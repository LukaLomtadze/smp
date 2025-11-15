const dt = document.querySelector(".date")

let date = new Date();

let day = date.getDate();
let month = date.getMonth();
let year = date.getFullYear();

console.log(day + "" + month + "" + year)

dt.innerHTML = `${day}.${month}.${year}`;

let minute = date.getMinutes()
let hours = date.getHours();

const clock = document.querySelector(".time")

clock.innerHTML = hours + ":" + minute