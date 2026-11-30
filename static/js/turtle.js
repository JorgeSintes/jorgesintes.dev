// The turtle wiggles when the pointer arrives and shakes a little more when clicked, never both.
// A click plays the shake before going home; the page that then loads stays still until the pointer has
// left the turtle once. Modified clicks (new tab etc.) and reduced-motion visitors navigate straight away.
const brand = document.querySelector(".brand");
const turtle = brand.querySelector("img");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let armed = !sessionStorage.getItem("turtleClicked");
sessionStorage.removeItem("turtleClicked");

brand.addEventListener("mouseleave", () => (armed = true));
brand.addEventListener("mouseenter", () => {
  if (armed && !brand.classList.contains("is-shaking")) brand.classList.add("is-wiggling");
});
turtle.addEventListener("animationend", () => brand.classList.remove("is-wiggling"));

brand.addEventListener("click", (event) => {
  const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (!plain || still.matches || brand.classList.contains("is-shaking")) return;
  event.preventDefault();
  armed = false;
  brand.classList.remove("is-wiggling");
  brand.classList.add("is-shaking");
  sessionStorage.setItem("turtleClicked", "1");
  turtle.addEventListener("animationend", () => (location.href = brand.href), { once: true });
});
