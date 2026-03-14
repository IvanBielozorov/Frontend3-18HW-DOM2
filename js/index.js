// Task 1
const categoriesEl = document.querySelector("#categories");
const items = categoriesEl.querySelectorAll(".item");
console.log(`У списку ${items.length} категорії`);
items.forEach((item) => {
  const title = item.querySelector("h2").textContent;
  const elements = item.querySelectorAll("li").length;

  console.log(`Категорія: ${title}`);
  console.log(`Кількість елементів: ${elements}`);
});
// Task 2
const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];
const addingIngredientsToHTML = (ingredients) => {
  const ulEl = document.getElementById("ingredients");

  const items = ingredients.map(ingredient => {
    const liEl = document.createElement("li");
    liEl.textContent = ingredient;
    liEl.classList.add("ingredients-item");
    return liEl;
  });

  ulEl.append(...items);
};
   
addingIngredientsToHTML(ingredients)
// Task3
const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];
const gallery = document.querySelector("#gallery");

const markup = images.map((image) => {
    return `
      <li>
        <img src="${image.url}" alt="${image.alt}">
      </li>
    `;
  })
  .join("");

gallery.insertAdjacentHTML("beforeend", markup);
// Task 4
let counterValue = 0;

const valueEl = document.querySelector("#value");
const incrementBtn = document.querySelector('[data-action="increment"]');
const decrementBtn = document.querySelector('[data-action="decrement"]');

function increment() {
  counterValue += 1;
  valueEl.textContent = counterValue;
}

function decrement() {
  counterValue -= 1;
  valueEl.textContent = counterValue;
}

incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);





