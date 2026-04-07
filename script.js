const btn = document.querySelector(".btn");
console.log(btn);
const boDy = document.querySelector(".boDy");
console.log(boDy);

btn.addEventListener("click", () => {
  boDy.classList.toggle("dark-mode");
});
