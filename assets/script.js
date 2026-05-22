console.log("Leo's Home Service website loaded successfully");

// About JS Start
window.addEventListener("scroll",function(){
document.querySelectorAll(".why-card,.process-box,.mission-box")
.forEach(box=>{
let top=box.getBoundingClientRect().top;
if(top < window.innerHeight-100){
box.style.opacity="1";
box.style.transform="translateY(0)";
}
});
});
document.querySelectorAll(".why-card,.process-box,.mission-box")
.forEach(box=>{
box.style.opacity="0";
box.style.transform="translateY(40px)";
box.style.transition="all .7s ease";
});

// Gallery JS Start
const images = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-lightbox");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
let currentIndex = 0;

function showImage(index) {
    currentIndex = index;
    lightboxImg.src = images[index].src;
    lightbox.classList.add("show");
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        showImage(index);
    });
});

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") {
        nextImage();
    }

    if (e.key === "ArrowLeft") {
        prevImage();
    }

    if (e.key === "Escape") {
        lightbox.classList.remove("show");
    }
});