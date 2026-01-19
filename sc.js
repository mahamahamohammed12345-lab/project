const values = [
  { img: "icons/comfort.png", title: "الراحة", desc: "تصميم يراعي الراحة في كل تفاصيل القطعة." },
  { img: "icons/quality.png", title: "الجودة", desc: "خامات عالية تضمن متانة طويلة." },
  { img: "icons/taste.png", title: "الذوق", desc: "تصاميم تناسب جميع الأذواق." },
  { img: "icons/calm.png", title: "الهدوء", desc: "قطع هادئة تناسب أجواء المنزل." },
  { img: "icons/flex.png", title: "المرونة", desc: "تصميم يناسب مساحات مختلفة." },
  { img: "icons/precision.png", title: "الدقة", desc: "تنفيذ متقن مع اهتمام بالتفاصيل." },
  { img: "icons/trust.png", title: "الثقة", desc: "التزام بالمواعيد وشفافية في التعامل." },
  { img: "icons/eco.png", title: "الاستدامة", desc: "خامات صديقة للبيئة قدر الإمكان." },
  { img: "icons/idea.png", title: "الابتكار", desc: "نبحث دائمًا عن أفكار جديدة لتطوير الأثاث." },
  { img: "icons/service.png", title: "الخدمة", desc: "دعم وتوصيل سريع مع متابعة مستمرة." }
];

const valueIcon = document.querySelector(".value-icon");
const valueTitle = document.querySelector(".value-title");
const valueDesc = document.querySelector(".value-desc");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showValue(index) {
  valueIcon.src = values[index].img;   // ← الصورة هنا
  valueTitle.textContent = values[index].title;
  valueDesc.textContent = values[index].desc;

  dots.forEach(d => d.classList.remove("active"));
  dots[index].classList.add("active");
}

// عند الضغط على النقاط
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    currentIndex = parseInt(dot.getAttribute("data-index"));
    showValue(currentIndex);
  });
});

// التبديل التلقائي
setInterval(() => {
  currentIndex = (currentIndex + 1) % values.length;
  showValue(currentIndex);
}, 3000);

// أول تحميل
showValue(0);