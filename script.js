document.addEventListener('DOMContentLoaded', () => {

    function enableHover(sectionSelector, imagesArray) {
        const section = document.querySelector(sectionSelector);
        if (!section) return;

        const imgs = section.querySelectorAll('.preview img');

        section.addEventListener('mouseenter', () => {
            const shuffled = [...imagesArray].sort(() => Math.random() - 0.5);

            imgs.forEach((img, index) => {
                if (shuffled[index]) {
                    img.src = shuffled[index];
                }
            });
        });
    }

    // ✅ المطبخ
    enableHover('.section-item.kitchen', [
        'kitchen/1.jpg',
        'kitchen/2.jpg',
        'kitchen/3.jpg',
        'kitchen/4.jpg'
    ]);

    // ✅ الأريكة
    enableHover('.section-item.sofa', [
        'sofa/1.jpg',
        'sofa/2.jpg',
        'sofa/3.jpg',
        'sofa/4.jpg'
    ]);

    // ✅ الأسرة
    enableHover('.section-item.bed', [
        'bed/1.jpg',
        'bed/2.jpg',
        'bed/3.jpg',
        'bed/4.jpg'
    ]);

    // ✅ الخزائن
    enableHover('.section-item.wardrobe', [
        'Wardrobe/1.jpg',
        'Wardrobe/2.jpg',
        'Wardrobe/3.jpg',
        'Wardrobe/4.jpg'
    ]);

    // ✅ الديكور
    enableHover('.section-item.decor', [
        'decor/1.jpg',
        'decor/2.jpg',
        'decor/3.jpg',
        'decor/4.jpg'
    ]);

});

function showMore() {
    const section = document.getElementById("more-info");

    section.style.display = "block";

    section.scrollIntoView({
        behavior: "smooth"
    });
}
const track = document.querySelector(".slider-track");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

const cardWidth = document.querySelector(".goal-card").offsetWidth + 20; // 20 = gap

next.addEventListener("click", () => {
  track.scrollLeft += cardWidth;
});

prev.addEventListener("click", () => {
  track.scrollLeft -= cardWidth;
});