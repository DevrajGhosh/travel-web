const menutab = document.querySelector(".menu-tab");
const menuicon = document.querySelector(".menu-icon");

let clk = 0;
menuicon.addEventListener("click", () => {
    clk++;
    if(clk%2 === 0){
        menutab.classList.add("hide");
    }else{
        menutab.classList.remove("hide");
    }
});
onscroll = () => {
    menutab.classList.add("hide");

};

const animate = ScrollReveal({
    origin: "top",
    distance : "60px",
    duration: "2500",
    delay: "400",
});

animate.reveal(".navbar");
animate.reveal(".contact-ph");
animate.reveal(".hero-content, .about p", {origin:"left"});
animate.reveal(".hero", {origin:"bottom"});
animate.reveal(".tour-info, .tour-card, .tour-detail", {interval:100});
