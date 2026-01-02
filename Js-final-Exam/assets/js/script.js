let product = [];

const defaultRecipes = [
    { id: "101", name: "Pasta", ingredients: "pasta,Flour,Water,Salt", instructions: "Cooking pasta requires bringing a large pot of heavily salted water (about 1–2 tablespoons of salt per 4-6 quarts of water) to a rolling boil. For dried pasta, cook for the time indicated on the package or until al dente (firm to the bite), typically 8–12 minutes. Fresh pasta cooks much faster, usually in just 1–3 minutes. ", cuisinetype: "Italian", qty: 1, stock: 5, img: "C:/Javascript/Js-final-Exam/assets/images/pasta img.jpg" },
    { id: "102", name: "Burger", ingredients: "Patty,Bun,Tomato,onion", instructions: "Creating the perfect burger involves selecting the right meat, forming patties without overworking the beef, and cooking them to the correct temperature. ", cuisinetype: "American", qty: 1, stock: 5, img: "C:/Javascript/Js-final-Exam/assets/images/burger img.jpg" },
    { id: "103", name: "Pizza", ingredients: "All-purpose flour,Warm water,Salt,Herbs and spices", instructions: "Cold dough is less pliable and tends to resist stretching, while warm dough is easier to handle. Before using Prepa Pizza's premade dough, allow it to sit at room temperature for at least 30 minutes ", cuisinetype: "New York Pizza", qty: 1, stock: 5, img: "C:/Javascript/Js-final-Exam/assets/images/pizza img.jpg" },
    { id: "104", name: "Sandwich", ingredients: "Bread,Cheese,Vegetable toppings like lettuce, tomatoes or pickles,Sandwich meat", instructions: "It is a street style sandwich loaded with vegetables and cheese that you can have when want to end a big hunger. ",cuisinetype: "Cuban sandwich" ,qty: 1, stock: 5, img: "C:/Javascript/Js-final-Exam/assets/images/sandwich img.jpg" },

]

if (!localStorage.getItem("product")) {
    localStorage.setItem("product", JSON.stringify(defaultRecipes));
}

document.getElementById("AddRecipeBtn").addEventListener("click", function () {
    const recipeid = document.getElementById("recipeid").value;
    const recipename = document.getElementById("recipeName").value;
    const recipeingredients = document.getElementById("recipeIngredients").value;
    const recipeinstruction = document.getElementById("recipeInstruction").value;
    const recipecuisinetype = document.getElementById("recipeCuisinetype").value;
    const recipeimg = document.getElementById("recipeImg").value;

    
    if (!recipeid || !recipename || !recipeingredients || !recipeinstruction || !recipecuisinetype || !recipeimg) {
    alert("Please Fill The Detail For Add Recipe");
    return;
}



const newRecipes = {
    id: recipeid,
    name: recipename,
    ingredients: recipeingredients,
    instructions: recipeinstruction,
    cuisinetype: recipecuisinetype,
    qty: 1,
    stock: 1,
    img: recipeimg,
};

let storeRecipes = JSON.parse(localStorage.getItem("product")) || [];
let duplicate = storeRecipes.find(
    r => r.id === recipeid || r.name.toLowerCase() === recipename.toLowerCase()
);

if (duplicate) {
    alert("Product with same ID or Name already exists!");
    return;
}
storeRecipes.push(newRecipes);
    localStorage.setItem("product", JSON.stringify(storeRecipes));

    alert("Recipe Added Successfully");
    window.location.href = "index.html";

});

function displayRecipes(){
    let recipes = JSON.parse(localStorage.getItem("product")) || [];
    let container = document.getElementById("productContainer");


    container.innerHTML="";

    recipes.forEach(reci => {
        container.innerHTML+=`
             <div class="col-3">
                        <div class="card p-0" style="width:300px; min-height:400px  ;">
                            <img src="${reci.img}" class="card-img-top" alt="1-img" style="min-height:230px;">
                            <div class="card-body">
                                <h5 >Recipe Name:- ${reci.name}</h5>
                                <p > Recipe Ingredients:- ${reci.ingredients.slice(0,35)}..</p>
                                <p> Recipe Instructions :- ${reci.instructions.slice(0,100)}..</p>
                                <h6>Recipe cuisinetype :-${reci.cuisinetype.slice(0,10)}..</h6>
                            </div>
                        </div>
                     </div>`
    });
};


function renderRecipes(filter = "all") {
  const filterItems = document.getElementById("filterItems");
  filterItems.innerHTML = "";

  let recipes = JSON.parse(localStorage.getItem("product")) || [];

  recipes.forEach((r) => {
    if (filter !== "all" && r.cuisinetype !== filter) return;

    const div = document.createElement("div");
     div.className = "col-md-6 d-flex justify-content-center mb-4";

    div.innerHTML = `
      <div class="card" style="min-height:200px; width:300px;">
        <img src="${r.img}" class="card-img-top" style="height:200px">
        <div class="card-body">
          <h5>${r.name}</h5>
          <p><strong>Ingredients:</strong> ${r.ingredients}</p>
          <p><strong>Cuisine:</strong> ${r.cuisinetype}</p>
        </div>
      </div>
    `;

    filterItems.appendChild(div);
  });
}
window.onload = displayRecipes;