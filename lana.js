 const soundBtn = new Audio("huhuhu.mp3");
 const soundLink = new Audio("matthewvakaliuk73627-mouse-click-290204.mp3")

function toggleMenu() {
    const menu = document.getElementById("menu");
    const btn = document.getElementById("menu-btn");

    if (menu.style.display === "block") {
        menu.style.display = "none";

    } else {menu.style.display = "block";}
 
    soundBtn.play();
    soundBtn.currentTime = 0;

  btn.classList.toggle("active");
}

      

    document.querySelectorAll(".menu a").forEach(a => {
        a.addEventListener("click", (e) => {

            e.stopPropagation();
            soundLink.currentTime = 0;
            soundLink.play();
        
    });

  
});


