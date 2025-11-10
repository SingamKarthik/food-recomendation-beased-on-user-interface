// -------------------- Recipe Data --------------------
const recipes = [
  { name: "Paneer Butter Masala", cuisine: "Indian", diet: "Vegetarian", ingredients: ["paneer", "tomato", "butter"], image: "images/paneer.jpg" },
  { name: "Chicken Biryani", cuisine: "Indian", diet: "Non-Vegetarian", ingredients: ["chicken", "rice", "spices"], image: "images/biryani.jpg" },
  { name: "Mutton Biryani", cuisine: "Indian", diet: "Non-Vegetarian", ingredients: ["mutton", "rice", "spices"], image: "images/mutton biryani.jpg" },
  { name: "Fish Fry", cuisine: "Indian", diet: "Non-Vegetarian", ingredients: ["fish", "spices"], image: "images/fish fry.jpg" },
  { name: "Margherita Pizza", cuisine: "Italian", diet: "Vegetarian", ingredients: ["cheese", "tomato", "dough"], image: "images/pizza.jpg" },
  { name: "Tacos", cuisine: "Mexican", diet: "Non-Vegetarian", ingredients: ["beef", "tortilla", "cheese"], image: "images/tacos.jpg" },
  { name: "Vegan Salad", cuisine: "Italian", diet: "Vegan", ingredients: ["lettuce", "tomato", "cucumber"], image: "images/salad.jpg" },
  { name: "Chicken Fried Rice", cuisine: "chinese", diet: "Non-Vegetarian", ingredients: ["chicken", "rice"], image: "images/chicken fried rice.jpg" },
  { name: "Noodles", cuisine: "chinese", diet: "Vegan", ingredients: ["carrot", "noodles", "cucumber"], image: "images/noodles.jpg" }
];

let savedRecipes = [];

// -------------------- Greeting --------------------
window.onload = () => {
  const name = localStorage.getItem("username");
  if (name) {
    document.getElementById("greeting").innerText = `Hello, ${name}! 👋`;
  } else {
    window.location.href = "login.html";
  }
};

// -------------------- Recommendation Logic --------------------
function recommendRecipes() {
  const cuisine = document.getElementById("cuisine").value;
  const diet = document.getElementById("diet").value;
  const ingredient = document.getElementById("ingredient").value.toLowerCase();

  const filtered = recipes.filter(recipe =>
    (cuisine === "any" || recipe.cuisine.toLowerCase() === cuisine.toLowerCase()) &&
    (diet === "any" || recipe.diet.toLowerCase() === diet.toLowerCase()) &&
    (ingredient === "" || recipe.ingredients.some(ing => ing.toLowerCase().includes(ingredient)))
  );

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  if (filtered.length === 0) {
    resultsDiv.innerHTML = "<p>No recipes found. Try different preferences!</p>";
  } else {
    filtered.forEach(recipe => {
      const div = document.createElement("div");
      div.classList.add("recipe-card");
      div.innerHTML = `
        <button class="like-btn" onclick="toggleLike(event, '${recipe.name}')">♡</button>
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
        <p><b>Cuisine:</b> ${recipe.cuisine}</p>
        <p><b>Diet:</b> ${recipe.diet}</p>
      `;
      resultsDiv.appendChild(div);
    });
  }
}

// -------------------- Like Button Logic --------------------
function toggleLike(event, recipeName) {
  event.stopPropagation();
  const btn = event.target;

  if (savedRecipes.includes(recipeName)) {
    savedRecipes = savedRecipes.filter(r => r !== recipeName);
    btn.innerHTML = "♡";
  } else {
    savedRecipes.push(recipeName);
    btn.innerHTML = "❤️";
  }
}
