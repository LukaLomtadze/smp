document.addEventListener("keydown", (e) => {
    if (e.key === "l") {
      const karebiImg = document.querySelector(".karebi");
  
      const img1 = "./icons:images/karebi.png";       // original
      const img2 = "./icons:images/reddoor.png"; // changed version
  
      // toggle
      karebiImg.src = (karebiImg.src.includes("karebi.png")) ? img2 : img1;
    }

    if(e.key === "2"){
        const matori = document.querySelector(".yviteliragaca")
        const img3 = './icons:images/yviteliragaca.png'
        const img4 = './icons:images/redmatori.png'

        matori.src = (matori.src.includes("yviteliragaca.png")) ? img4 : img3
    }
});
  
document.addEventListener("keydown", (e) => {
  if(e.key === "z"){
      const micro = document.querySelector(".micro");

      const img1 = "./icons:images/microphone.png";       
      const img2 = "./icons:images/mutedmicro.png"; 

      micro.src = micro.src.endsWith("mutedmicro.png") ? img1 : img2;
  }
});
