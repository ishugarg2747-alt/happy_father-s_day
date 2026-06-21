/* ==========================================
   ELEMENTS
========================================== */

const book =
document.getElementById("book");

const papers =
document.querySelectorAll(".paper");

const pageSound =
document.getElementById("pageSound");

const memoryEnding =
document.getElementById("memoryEnding");

const unlockBtn =
document.getElementById("unlockBtn");

/* ==========================================
   PAGE STATE
========================================== */

let currentPage = 0;

/* ==========================================
   STACK ORDER
========================================== */

papers.forEach((paper,index)=>{

    paper.style.zIndex =
    papers.length - index;

});

/* ==========================================
   GOLDEN PARTICLES
========================================== */

function createParticles(){

    for(let i=0;i<25;i++){

        const particle =
        document.createElement("div");

        particle.className =
        "particle";

        particle.style.left =
        Math.random() * 100 + "%";

        particle.style.animationDuration =
        (8 + Math.random()*8) + "s";

        particle.style.animationDelay =
        Math.random()*6 + "s";

        document.body.appendChild(
            particle
        );
    }
}

createParticles();

/* ==========================================
   OPEN BOOK
========================================== */

function openBook(){

    if(
        book.classList.contains("open")
    ) return;

    book.classList.add("open");

}

/* ==========================================
   PAGE SOUND
========================================== */

function playPageSound(){

    pageSound.currentTime = 0;

    pageSound.play();

}

/* ==========================================
   NEXT PAGE
========================================== */

function nextPage(){

    if(currentPage < papers.length){

        playPageSound();

        papers[currentPage]
        .classList.add("flipped");

        currentPage++;

        checkCompletion();
    }

}

/* ==========================================
   PREVIOUS PAGE
========================================== */

function prevPage(){

    if(currentPage > 0){

        playPageSound();

        currentPage--;

        papers[currentPage]
        .classList.remove("flipped");
    }

}

/* ==========================================
   LAST PAGE DETECTION
========================================== */

function checkCompletion(){

    if(
        currentPage === papers.length
    ){

        setTimeout(()=>{

            showEnding();

        },1200);
    }
}

/* ==========================================
   SHOW ENDING
========================================== */

function showEnding(){

    memoryEnding.classList.add(
        "show"
    );

}

/* ==========================================
   SMALL CELEBRATION
========================================== */

function celebrationBurst(){

    for(let i=0;i<20;i++){

        const star =
        document.createElement("div");

        star.innerHTML = "⭐";

        star.style.position =
        "fixed";

        star.style.left =
        "50%";

        star.style.top =
        "50%";

        star.style.fontSize =
        "24px";

        star.style.pointerEvents =
        "none";

        star.style.zIndex =
        "9999";

        const x =
        (Math.random()-0.5)*500;

        const y =
        (Math.random()-0.5)*500;

        document.body.appendChild(
            star
        );

        star.animate(

        [

        {
            transform:
            "translate(0,0) scale(.5)",
            opacity:1
        },

        {
            transform:
            `translate(${x}px,${y}px) scale(1.5)`,
            opacity:0
        }

        ],

        {
            duration:1500,
            easing:"ease-out"
        }

        );

        setTimeout(()=>{

            star.remove();

        },1500);

    }
}

/* ==========================================
   UNLOCK BALLOONS
========================================== */

unlockBtn.addEventListener(
"click",
()=>{

    celebrationBurst();

    localStorage.setItem(
        "scrapbookCompleted",
        "true"
    );

    setTimeout(()=>{

        alert(
        "🎈 Balloon Memories Unlocked!"
        );

        /*
        Return focus to main tab
        */

        window.close();

    },1200);

});

/* ==========================================
   KEYBOARD CONTROLS
========================================== */

document.addEventListener(
"keydown",
(e)=>{

    if(
        e.key === "ArrowRight"
    ){

        nextPage();
    }

    if(
        e.key === "ArrowLeft"
    ){

        prevPage();
    }

});

/* ==========================================
   COVER HINT ANIMATION
========================================== */

window.addEventListener(
"load",
()=>{

    const cover =
    document.querySelector(
        ".cover"
    );

    setInterval(()=>{

        if(
            !book.classList.contains(
                "open"
            )
        ){

            cover.animate(

            [

            {
                transform:
                "scale(1)"
            },

            {
                transform:
                "scale(1.02)"
            },

            {
                transform:
                "scale(1)"
            }

            ],

            {
                duration:1200
            }

            );
        }

    },3500);

});