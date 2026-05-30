let recipes = [];
let currentPage = 1;
const itemsPerPage = 6;

// LOAD DEFAULT
document.addEventListener("DOMContentLoaded", () => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
        .then(res => res.json())
        .then(data => {
            recipes = data.meals || [];
            displayRecipes();
           
            console.log(recipes);
        });
});

// SEARCH
document.getElementById("searchInput").addEventListener("input", function () {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${this.value}`)
        .then(res => res.json())
        .then(data => {
            recipes = data.meals || [];
            currentPage = 1;
            displayRecipes();
        });
});

// DISPLAY
function displayRecipes() {
    const container = document.getElementById("recipeContainer");
    container.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;  
    let check = currentPage - 1;
    console.log("Current" + check);
    const paginated = recipes.slice(start, start + itemsPerPage);  
    let page = start + itemsPerPage;
      console.log("this" + " " + page );
 
   

    paginated.forEach(meal => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4 fade-in";

        // ingredients
        let ingredients = "";
        for (let i = 1; i <= 8; i++) {
            let ing = meal[`strIngredient${i}`];
            if (ing && ing.trim() !== "") {
                ingredients += `<li>${ing}</li>`;
            }
        }

        col.innerHTML = `
        <div class="flip-card" onclick="flipCard(this, event)">
            <div class="flip-card-inner">

                <!-- FRONT -->
                <div class="flip-card-front card">
                    <img src="${meal.strMealThumb}" class="card-img-top">
                    <div class="card-body text-center">
                        <h5>${meal.strMeal}</h5>
                        <small class="text-muted">Click to flip</small>
                    </div>
                </div>

                <!-- BACK -->
                <div class="flip-card-back card">
                    <h6>📃 Ingredients</h6>
                    <ul>${ingredients}</ul>

                    <h6>👨‍🍳 Instructions</h6>
                    <p style="font-size: 13px;">
                        ${meal.strInstructions}
                    </p>
             
                    </br>
                    <a href="${meal.strYoutube}" target="_blank" style="text-decoration:none">▶️YouTube🔴</a>
                </div>

            </div>
        </div>
        `;

        container.appendChild(col);
    });
}

// FLIP + FOCUS
function flipCard(card, event) {
    event.stopPropagation();

    const isFocused = card.classList.contains("focused");

    document.querySelectorAll(".flip-card").forEach(c => {
        c.classList.remove("focused");
        c.classList.remove("flipped");
    });

    document.body.classList.remove("focus-mode");

    if (!isFocused) {
        card.classList.add("flipped", "focused");
        document.body.classList.add("focus-mode");
    }
}

// CLOSE WHEN CLICK OUTSIDE
document.body.addEventListener("click", () => {
    document.querySelectorAll(".flip-card").forEach(c => {
        c.classList.remove("focused", "flipped");
    });
    document.body.classList.remove("focus-mode");
});

// PAGINATION
function nextPage() {
    if (currentPage * itemsPerPage < recipes.length) {
        currentPage++;
        displayRecipes();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayRecipes();
    }
}