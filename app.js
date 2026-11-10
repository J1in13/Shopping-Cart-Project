let CafeMenu =  [
{name: "Croquembouche", price: 175, type: "food", stock: 2},
{name: "Mille Feuille", price: 7, type: "food", stock: 12},
{name: "Madeleines", price: 5.99, type: "food", stock: 9},
{name: "Financier", price: 2.95, type: "food", stock: 8},
{name: "Gâteau St. Honoré", price: 48, type: "food", stock: 3},
{name: "Gâteau Basque", price: 52.95, type: "food", stock: 3},
{name: "Mille Crêpe Slice", price: 10, type: "food", stock: 12},
{name: "Tiramisu", price: 8, type: "food", stock: 10},
{name: "Strawberry Cream Pie", price: 45, type: "food", stock: 4},
{name: "Ice Cream Pie", price: 25.99, type: "food", stock: 3},
{name: "Pavlova", price: 7.50, type: "food", stock: 5},
{name: "Panna Cotta", price: 9.99, type: "food", stock: 4},
{name: "Crème Brûlée", price: 8, type: "food", stock: 9},
{name: "Macarons (2 dozen)", price: 65, type: "food", stock: 2},
{name: "Chocolate Dulce de Leche (slice)", price: 9.99, type: "food", stock: 16},
{name: "Marble Loaf Cake", price: 25, type: "food", stock: 3},
{name: "Baked Alaska", price: 80, type: "food", stock: 3},

{name: "Water", price: 2.99, type: "drink", stock: 20},
{name: "Coffee", price: 5.99, type: "drink", stock: 21},
{name: "Affogato", price: 9.99, type: "drink", stock: 15},
{name: "Tea", price: 6.25, type: "drink", stock: 19},
{name: "Milk Tea", price: 7.50, type: "drink", stock: 25},
{name: "Hot Chocolate", price: 5.75, type: "drink", stock: 17},
{name: "Artisan Hot Chocolate", price: 9.50, type: "drink", stock: 13},
]

let item = { name: "fgsad", price: 600};
function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}

const buttons = document.querySelectorAll("button");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    //go find item in array
    //items[data-item]
  }),
);