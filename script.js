let wantedLevel = 2;
let wantedIcons = document.querySelectorAll(".wantedPicFilled");


const sp1 = document.getElementById("sp1");
const sp2 = document.getElementById("sp2");
const sp3 = document.getElementById("sp3");

for (let i = 0; i < wantedIcons.length; i++) {
    if (i < wantedLevel) {
        wantedIcons[i].src = "./icons:images/wantedFilled.png";
    } else {
        wantedIcons[i].src = "./icons:images/UnfilledWanted.png";
    }
}



function setLevel(type, percent, spanID) {
    document.querySelector(`.${type}`).style.setProperty('--percent', percent);
    const span = document.getElementById(spanID)
    span.textContent = percent
}
  
setLevel('health', 15, "sp1");
setLevel('hunger', 55, "sp2");
setLevel('shield', 57, "sp3");
  

function setMoneyOnHand(amout){
    document.getElementById("mnsp1").textContent = amout
}

setMoneyOnHand(320)
function setMoneyInBank(amout){
    document.getElementById("mnsp2").textContent = amout
}
setMoneyInBank(15000000)