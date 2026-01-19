const items = document.querySelectorAll(".accordion-item");

items.forEach(item => {
  const header = item.querySelector(".accordion-header");

  header.addEventListener("click", () => {

    items.forEach(i => {
      if(i !== item) i.classList.remove("open");
    });

    item.classList.toggle("open");
  });
});