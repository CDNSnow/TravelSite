let currentSlide = 0;

const pictures = config.pictures;
const captions = config.captions;

const slideImage = document.getElementById("slideImage");
const caption = document.getElementById("caption");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const carousel = document.querySelector(".carousel");
const slideCounter = document.getElementById("slideCounter");

// Set the browser tab title and create the header.
function createHeader() {
    document.title = config.title;

    const container = document.getElementById("siteHeader");

    let header = config.header + "&nbsp;|&nbsp;&nbsp;&nbsp;";

    for (let i = 0; i < config.links.length; i++) {
        header += `<a href="${config.hrefs[i]}">`;
        header += `${config.links[i]}</a>`;
        header += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
    }

    container.innerHTML = header;
}

// Adjust the picture to fit the available screen space.
function adjustCarousel() {
    if (!slideImage.naturalWidth || !slideImage.naturalHeight) {
        return;
    }

    const availableWidth = window.innerWidth - 116;const slideCounter = document.getElementById("slideCounter");
    const availableHeight = window.innerHeight * 0.9;

    const scale = Math.min(
        availableWidth / slideImage.naturalWidth,
        availableHeight / slideImage.naturalHeight,
        1
    );

    slideImage.style.width =
        (slideImage.naturalWidth * scale) + "px";

    slideImage.style.height =
        (slideImage.naturalHeight * scale) + "px";

    carousel.style.width = "fit-content";
}

// Display the selected picture and its caption.
function showSlide(index) {
    currentSlide = (index + pictures.length) % pictures.length;

    slideImage.src = pictures[currentSlide];
    slideImage.alt = captions[currentSlide];
    caption.textContent = captions[currentSlide];

    slideCounter.textContent =
        (currentSlide + 1) + " / " + pictures.length;
}

// Navigate backward.
prevButton.addEventListener("click", function () {
    showSlide(currentSlide - 1);
});

// Navigate forward.
nextButton.addEventListener("click", function () {
    showSlide(currentSlide + 1);
});

// Adjust layout after the picture loads.
slideImage.addEventListener("load", adjustCarousel);

// Adjust layout when the window changes size.
window.addEventListener("resize", adjustCarousel);

// Initialize the page.
createHeader();
showSlide(0);