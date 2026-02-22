const foodInput = document.getElementById("foodInput");
const addBtn = document.getElementById("addBtn");
const foodList = document.getElementById("foodList");
const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");

let foods = JSON.parse(localStorage.getItem("foods")) || [];
let theme = localStorage.getItem("theme") || "light";

if (theme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

function renderFoods(list) {
  foodList.innerHTML = "";
  list.forEach((food, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${food}</span>
      <span class="delete" onclick="deleteFood(${index})">❌</span>
    `;
    foodList.appendChild(li);
  });
}

function addFood() {
  const food = foodInput.value.trim();
  if (!food) return;

  foods.push(food);
  localStorage.setItem("foods", JSON.stringify(foods));
  foodInput.value = "";
  renderFoods(foods);
}

function deleteFood(index) {
  foods.splice(index, 1);
  localStorage.setItem("foods", JSON.stringify(foods));
  renderFoods(foods);
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  renderFoods(foods.filter((food) => food.toLowerCase().includes(value)));
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

addBtn.addEventListener("click", addFood);

renderFoods(foods);
