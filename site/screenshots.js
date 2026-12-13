const screenshots = Array.from(document.querySelectorAll(".tool-screenshots figure"));
const viewer = document.querySelector(".screenshot-viewer");
const title = viewer.querySelector("#screenshot-title");
const preview = viewer.querySelector(".screenshot-preview");
const count = viewer.querySelector(".screenshot-count");
const closeButton = viewer.querySelector(".screenshot-close");
let activeIndex = 0;
let opener;

function showScreenshot(index) {
  activeIndex = (index + screenshots.length) % screenshots.length;
  const figure = screenshots[activeIndex];
  title.textContent = figure.querySelector("figcaption").textContent;
  preview.alt = figure.querySelector("img").alt;
  preview.src = figure.querySelector("a").href;
  count.textContent = `${activeIndex + 1} / ${screenshots.length}`;
}

screenshots.forEach((figure, index) => {
  const link = figure.querySelector("a");
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey
      || event.shiftKey || event.altKey || typeof viewer.showModal !== "function") return;
    event.preventDefault();
    opener = link;
    showScreenshot(index);
    viewer.showModal();
  });
});

closeButton.addEventListener("click", () => viewer.close());
viewer.querySelector(".screenshot-previous").addEventListener("click", () => showScreenshot(activeIndex - 1));
viewer.querySelector(".screenshot-next").addEventListener("click", () => showScreenshot(activeIndex + 1));
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showScreenshot(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
viewer.addEventListener("click", (event) => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
viewer.addEventListener("close", () => opener?.focus());
