// PLAY BUTTON
const mainPlay = document.querySelector(".main-play");

let isPlaying = false;

mainPlay.addEventListener("click", () => {

    if(isPlaying){

        mainPlay.classList.remove("fa-circle-pause");
        mainPlay.classList.add("fa-circle-play");

        isPlaying = false;

    }else{

        mainPlay.classList.remove("fa-circle-play");
        mainPlay.classList.add("fa-circle-pause");

        isPlaying = true;
    }
});

// SONG DATA
const songs = [
    {
        title:"Night Vibes",
        artist:"Arijit Singh",
        image:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=300"
    },

    {
        title:"Dream Beats",
        artist:"Alan Walker",
        image:"https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=300"
    },

    {
        title:"Love Story",
        artist:"Atif Aslam",
        image:"https://images.unsplash.com/photo-1499364615650-ec38552f4f34?q=80&w=300"
    }
];

// CARD PLAY BUTTONS
const playButtons = document.querySelectorAll(".play-btn");

playButtons.forEach((btn, index) => {

    btn.addEventListener("click", () => {

        document.getElementById("player-title").innerText =
        songs[index].title;

        document.getElementById("player-artist").innerText =
        songs[index].artist;

        document.getElementById("player-img").src =
        songs[index].image;

        mainPlay.classList.remove("fa-circle-play");

        mainPlay.classList.add("fa-circle-pause");

        isPlaying = true;

    });

});

// PROGRESS BAR
const progressBar = document.getElementById("progress-bar");

const currentTime = document.getElementById("current-time");

let progress = 0;

setInterval(() => {

    if(isPlaying){

        progress++;

        if(progress > 100){
            progress = 0;
        }

        progressBar.value = progress;

        updateTime(progress);
    }

}, 1000);

// UPDATE TIME
function updateTime(value){

    let totalSeconds = Math.floor((value / 100) * 225);

    let minutes = Math.floor(totalSeconds / 60);

    let seconds = totalSeconds % 60;

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    currentTime.innerText = `${minutes}:${seconds}`;
}

// VOLUME
const volume = document.getElementById("volume");

volume.addEventListener("input", () => {

    console.log("Volume:", volume.value);

});

// SCROLL ANIMATION
window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.background = "#000";

    }else{

        navbar.style.background =
        "rgba(0,0,0,0.7)";
    }
});

// GREETING MESSAGE
const greeting = document.createElement("div");

greeting.style.position = "fixed";
greeting.style.top = "100px";
greeting.style.right = "20px";
greeting.style.background = "#1DB954";
greeting.style.padding = "1rem 1.5rem";
greeting.style.borderRadius = "1rem";
greeting.style.fontWeight = "700";
greeting.style.zIndex = "999";

let hour = new Date().getHours();

if(hour < 12){

    greeting.innerText = "Good Morning 🎵";

}else if(hour < 18){

    greeting.innerText = "Good Afternoon 🎶";

}else{

    greeting.innerText = "Good Evening 🌙";
}

document.body.appendChild(greeting);

// AUTO REMOVE GREETING
setTimeout(() => {

    greeting.style.display = "none";

}, 4000);