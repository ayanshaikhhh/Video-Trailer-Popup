const btnE1 = document.querySelector(".btn");
const closeIconE1 = document.querySelector(".close-icon");
const trailerContainerE1 = document.querySelector(".trailer-container");
const videoE1 = document.querySelector("video");


btnE1.addEventListener("click", ()=> {
    trailerContainerE1.classList.remove("active");
    videoE1.play();
});



closeIconE1.addEventListener("click", ()=> {
    trailerContainerE1.classList.add("active");
    videoE1.pause();
    videoE1.currentTime = 0;
});












// -----------------------------------------------Additional code-------------------------------------------------------
// ...existing code...

// videoE1.addEventListener("ended", () => {
//     videoE1.currentTime = 0; // video ko shuru se start kare
//     videoE1.play();          // video ko dobara play kare
// });

// ...existing code...











































