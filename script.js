/* ==========================================
   ELEMENTS
========================================== */

const screens =
document.querySelectorAll(".screen");

const bgMusic =
document.getElementById("bgMusic");

const popSound =
document.getElementById("popSound");

const video =
document.getElementById("mainVideo");

/* ==========================================
   SCREEN CONTROL
========================================== */

function showScreen(screenId){

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    document
    .getElementById(screenId)
    .classList.add("active");
}

/* ==========================================
   MUSIC FADE IN
========================================== */

function fadeInMusic(){

    bgMusic.volume = 0;

    bgMusic.play();

    const fade = setInterval(()=>{

        if(bgMusic.volume < 0.6){

            bgMusic.volume += 0.02;

        }
        else{

            clearInterval(fade);
        }

    },100);
}

/* ==========================================
   MUSIC FADE OUT
========================================== */

function fadeOutMusic(){

    const fade = setInterval(()=>{

        if(bgMusic.volume > 0.02){

            bgMusic.volume -= 0.02;
        }
        else{

            bgMusic.pause();

            clearInterval(fade);
        }

    },100);
}

/* ==========================================
   START BUTTON
========================================== */

document
.getElementById("startBtn")
.addEventListener("click",()=>{

    fadeInMusic();

    showScreen("letterScreen");

    startTyping();

});

/* ==========================================
   LETTER
========================================== */

const letterText = `Parnam PITA SHREE 💕,

            happy fathers day papa ,mujhe bohot kushi h..
        ki mai aapki beti ho , aapne aabhi tak mujhe kabhi bhi akela feel hone nhi diya.
        Jaab-jaab mai aapke samne rooti thi toh aapka hath hamesha mere sar par hota tha....
        mujhe sachi mai kabhi bhi essa nhi laga ke aagar mai aapse kuch bhi bolu gyi toh aap bina kuch sunne meri bt taldogye.
        aap hamesha meri bakbak sunte ho aur meri irritating harkate bhi dekhte ho , aur bhi bohot kuch h.... 
        toh mai iss leter mai nhi likh paogyi aur sachi mai thanks papa ..... 
        mujhe nhi pata ke if aap meri life mai nhi hote toh mai kuch kar pati ....
        ap meri life itni easy bana di ,.... mai bohot jada thankful ho saab cheeso ke liye.

    ❤️ I LOVE YOU PAPA .....so so so much😘
`;

function startTyping(){

    let i = 0;

    const text =
    document.getElementById("typedText");

    text.innerHTML = "";

    function type(){

        if(i < letterText.length){

            text.innerHTML +=
            letterText.charAt(i);

            i++;

            setTimeout(type,35);
        }
    }

    type();
}

/* ==========================================
   OPEN SCRAPBOOK
========================================== */

document
.getElementById("openScrapbookBtn")
.addEventListener("click",()=>{

    window.open(
        "scrapbook.html",
        "_blank"
    );

});

/* ==========================================
   CHECK SCRAPBOOK COMPLETION
========================================== */

window.addEventListener("focus",()=>{

    const done =
    localStorage.getItem(
        "scrapbookCompleted"
    );

    if(done === "true"){

        showScreen(
            "balloonScreen"
        );

        createBalloons();

        localStorage.removeItem(
            "scrapbookCompleted"
        );
    }

});

/* ==========================================
   PARTICLES
========================================== */

function createParticles(){

    const container =
    document.getElementById(
        "particleContainer"
    );

    for(let i=0;i<30;i++){

        const particle =
        document.createElement("div");

        particle.className =
        "particle";

        particle.style.left =
        Math.random()*100 + "%";

        particle.style.animationDuration =
        8 + Math.random()*8 + "s";

        particle.style.animationDelay =
        Math.random()*5 + "s";

        container.appendChild(
            particle
        );
    }

}

createParticles();

/* ==========================================
   MEMORIES
========================================== */

const memories = [

{
image:"photo1.jpeg",
message:"Thank you for always being there ❤️"
},

{
image:"photo2.png",
message:"You are my biggest inspiration."
},

{
image:"photo3.jpeg",
message:"Every memory with you is special."
},

{
image:"photo4.jpeg",
message:"Thank you for every sacrifice."
},

{
image:"photo5.jpeg",
message:"You always believed in me."
},

{
image:"photo6.jpeg",
message:"My hero forever ❤️"
},

{
image:"photo7.png",
message:"Thank you Dad ❤️"
},

{
image:"photo8.jpeg",
message:"Happy Father's Day ❤️"
}

];

/* ==========================================
   BALLOONS
========================================== */

let balloonsCreated = false;
let openedCount = 0;

function createBalloons(){

    if(balloonsCreated)
    return;

    balloonsCreated = true;

    const container =
    document.getElementById(
        "balloonContainer"
    );

    const colors = [

        "#ff6b6b",
        "#ffd43b",
        "#74c0fc",
        "#69db7c",
        "#f783ac",
        "#9775fa",
        "#ffa94d",
        "#63e6be"

    ];

    const positions = [

        {left:"10%",top:"65%"},
        {left:"30%",top:"35%"},
        {left:"50%",top:"60%"},
        {left:"70%",top:"30%"},
        {left:"20%",top:"20%"},
        {left:"80%",top:"60%"},
        {left:"45%",top:"20%"},
        {left:"60%",top:"75%"}

    ];

    memories.forEach((memory,index)=>{

        setTimeout(()=>{

            const balloon =
            document.createElement("div");

            balloon.className =
            "balloon";

            balloon.style.background =
            colors[index];

            balloon.style.left =
            positions[index].left;

            balloon.style.top =
            positions[index].top;

            balloon.onclick = ()=>{

                openMemory(
                    balloon,
                    index
                );

            };

            container.appendChild(
                balloon
            );

        },index * 800);

    });

}

/* ==========================================
   MEMORY POPUP
========================================== */

function openMemory(
balloon,
index
){

    popSound.currentTime = 0;
    popSound.play();

    const x =
    balloon.offsetLeft;

    const y =
    balloon.offsetTop;

    balloon.remove();

    const star =
    document.createElement("div");

    star.className =
    "openedMarker";

    star.innerHTML = "⭐";

    star.style.left =
    x + "px";

    star.style.top =
    y + "px";

    document
    .getElementById(
        "balloonContainer"
    )
    .appendChild(star);

    document
    .getElementById(
        "memoryImage"
    )
    .src =
    memories[index].image;

    document
    .getElementById(
        "memoryMessage"
    )
    .innerText =
    memories[index].message;

    document
    .getElementById(
        "memoryModal"
    )
    .style.display =
    "flex";

    openedCount++;

    if(
        openedCount ===
        memories.length
    ){

        document
        .getElementById(
            "completionSection"
        )
        .style.display =
        "block";

    }

}

/* ==========================================
   CLOSE MODAL
========================================== */

document
.getElementById("closeModal")
.onclick = ()=>{

    document
    .getElementById(
        "memoryModal"
    )
    .style.display =
    "none";

};

/* ==========================================
   VIDEO
========================================== */

document
.getElementById("toVideoBtn")
.addEventListener("click",()=>{

    showScreen(
        "videoScreen"
    );

});

video.addEventListener(
"play",
fadeOutMusic
);

/* ==========================================
   CINEMATIC END
========================================== */

video.addEventListener(
"ended",
()=>{

    showScreen(
        "finalScreen"
    );

});