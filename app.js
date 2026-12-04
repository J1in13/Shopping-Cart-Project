let CafeMenu =  [
{name: "Croquembouche", title: "Croquembouche", price: 175, type: "food", stock: 2, img: "imgs/Croquembouche-picture.webp"}, 
{name: "Mille Feuille", title: "Mille Feuille", price: 7, type: "food", stock: 12, img: "imgs/Mille Feuille.webp"},
{name: "Madeleines", title: "Madeleines", price: 6, type: "food", stock: 9, img: "imgs/madeleines.jpg"},
{name: "Financier", title: "Financier", price: 3, type: "food", stock: 8, img: "imgs/Financiers-5-596x561.jpg"},
{name: "Gâteau St. Honoré", title: "Gâteau St. Honoré", price: 48, type: "food", stock: 3, img: "imgs/Gâteau St. Honoré.webp"},
{name: "Gâteau Basque", title: "Gâteau Basque", price: 53, type: "food", stock: 3, img: "imgs/Gâteau Basque.jpg"},
{name: "Mille Crêpe Slice", title: "Strawberry Mille Crêpe", price: 10, type: "food", stock: 12, img: "imgs/Mille Crêpe but better.jpg"},
{name: "Tiramisu", title: "Tiramisu", price: 9, type: "food", stock: 10, img: "imgs/Tiramisu.webp"},
{name: "Strawberry Cream Pie", title: "Strawberry Cream Pie", price: 45, type: "food", stock: 4, img: "imgs/PieChallenge-22-678x1024.webp"},
{name: "DdL Ice Cream Pie", title: "Dulce de Leche Ice Cream Pie", price: 26, type: "food", stock: 3, img: "imgs/mare_dulce_de_leche_ice_cream_pie_with_mocha_fudge_sauce_v.webp"},
{name: "Pavlova", title: "Pavlova", price: 8, type: "food", stock: 5, img: "imgs/pavlova3.jpg"},
{name: "Panna Cotta", title: "Layered Panna Cotta", price: 10, type: "food", stock: 4, img: "imgs/Strawberry-Panna-Cotta-with-Chocolate-1025x1536.webp"},
{name: "Crème Brûlée", title: "Passionfruit Crème Brûlée", price: 9, type: "food", stock: 9, img: "imgs/CBrulee.webp"},
{name: "Macarons (2 dozen)", title: "Macarons", price: 65, type: "food", stock: 2, img: "imgs/macaron.webp"},
{name: "Chocolate DdL Cake (slice)", title: "Chocolate Dulce de Leche Cake", price: 9.99, type: "food", stock: 16, img: "imgs/choc_dulce_de_leche_slice.webp"},
{name: "Marble Loaf Cake", title: "Marble Loaf Cake", price: 25, type: "food", stock: 3, img: "imgs/chocolate-vanilla-marble-loaf-cake.jpg"},
{name: "Baked Alaska", title: "Baked Alaska", price: 80, type: "food", stock: 3, img: "imgs/Baked Alaska.webp"},

{name: "Water", title: "Fiji Water", price: 3, type: "drink", stock: 20, img: "imgs/overpricedFancyWater.webp"},
{name: "Coffee", title: "Freshly Brewed Coffee", price: 6, type: "drink", stock: 21, img: "imgs/NOT_A_LATTE.png"},
{name: "Affogato", title: "Cafe Affogato", price: 7, type: "drink", stock: 15, img: "imgs/Affogato.webp"},
{name: "Tea", title: "Cafe Signature Tea", price: 6, type: "drink", stock: 19, img: "imgs/regular_NOT-MILK_tea.jpg"},
{name: "Milk Tea", title: "Freshly Brewed Milk Tea", price: 8, type: "drink", stock: 25, img: "imgs/fancy_tea.jpg"},
{name: "Hot Chocolate", title: "Hot Chocolate", price: 6, type: "drink", stock: 17, img: "imgs/HotChocolate.jpg"},
{name: "Artisan Hot Chocolate", title: "Artisan Hot Chocolate", price: 9, type: "drink", stock: 13, img: "imgs/fancier_hot_choc.jpg"},
]

let cart = {};
let cartTotal = 0;

// let item = { name: "fgsad", price: 600};
function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="CafeMenu[20]">
    <h2 class="card-title">${item.title}</h2>
      <img class="card-img" src="${item.img}" alt="${item.name}"
      >
      <p class="card-price">$${item.price}</p>
      <button class="card-btn">Add to Cart</button>
    </div>`,
  );
}

CafeMenu.forEach(inject);

// for (let i = 0; i < CafeMenu.length; i++) {
//   inject(CafeMenu[i]);
//   // inject(CafeMenu[0]); 
// }



const cardButtons = document.querySelectorAll("button.card-btn");
cardButtons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    cart.push(event.target.closest(".card").getAttribute("data-item"));
    console.log(cart);
    //go find item in array
    //items[data-item]
  cart.forEach((item) => {
    if (item === "Croquembouche") {
      console.log("Croquembouche is in the cart");
    }


  });  
  }),
);

// const shopButtons = document.querySelectorAll("button.shopping-cart-btn");
// shopButtons.forEach((button) =>
//   button.addEventListener("click", function (event) {

//     console.log(cart);

// ADD BUTTONS
const addButtons = document.querySelectorAll("button.add-btn");
cardButtons.forEach((button) =>
  button.addEventListener("click", function (event) { //waits for click
    let dataItem = event.target.closest(".card").getAttribute("data-item");
    //identifies clicked button
    //finda the product card containg that button, gets that product
    addToCart(CafeMenu[dataItem], dataItem)
  }),
);
// MINUS BUTTONS
const minusButtons = document.querySelectorAll("button.remove-btn");
cardButtons.forEach((button) =>
  button.addEventListener("click", function (event) { //waits for click
    let dataItem = event.target.closest(".card").getAttribute("data-item");
    //identifies clicked button
    //finda the product card containg that button, gets that product
    removeFromCart(CafeMenu[dataItem], dataItem)
  }),
);

//ADD FOOD TO CART
function addToCart(item, id) {
  const entries = document.getElementById("entries"); //finds area wher cart products appear
  if (item.stock > 0) { //if in stock
    if (cart[id]) { //if the product is already in stock
      if (cart[id].qty < Number(item.stock)) {
        cart[id].qty++;
        cartTotal += Number(item.price);
        let entryAmt = document.getElementById(`${id}amt`);
        let entry = document.getElementById(id);
        entryAmt.remove();
        entry.insertAdjacentHTML(
        "beforeend",
        `<p id="${id}amt">x${cart[id].qty}</p>`     
        );}
    }
    else {
      cart[id] = item;
      cart[id].qty = 1;
      cartTotal = Number(item.price);
      entries.insertAdjacentHTML(
        "beforeend",
        `<div id="${id}" class="entry">
        <h2>${item.name}</h2>
        <p id="${id}amt">x1</p>
        </div>`  
      );}
      updateQuantity(id);
      updateTotal();
      document.querySelector(".pop").style.display = "block";
  }
}

function showitem(item) {
  const container = document.querySelector(".cart");
  let text = item.split("");
  let price = "$";
  for (let i = 0; i <= text.length; i++) {
    if (text[i] == i) {
      price += `${i} `;
    }

  }

  container.insertAdjacentHTML(
    "beforeend",
    `<div class="eachItem">
      <button class="close-btn">x</button>
      <h1 class="confirm-ask">Confirm Purchase?</h1>
      <h2 class="name">${text}</h2>
      <img 
      class="card-img"
      src="imgs/${item}.webp"
      alt="${item}"
      >
      <p class="card-price">${price}</p>
      <div class="button-container">
          <button class="add-btn">+</button> 
          <button class="remove-btn">-</button>
      </div>
      
  </div> `,
  );
}

// document.querySelector("form").addEventListener("submit", function
// (event) {
//   event.preventDefault();
//   let x = document.querySelector("#coupon").value;
//   console.log (x);
//   x.textContent = "";
// });

// const cartButtons = document.querySelectorAll("button.card-btn");
// cardButtons.forEach((button) =>
//   button.addEventListener("click", function (event) {
//     ditem = event.target.closest(".card").getAttribute("data-item");
//     // cart.push(event.target.closest(".card").getAttribute("data-item"));
//     console.log(ditem);
//     showitem(ditem);
//     //go find item in array
//     //items[data-item]


//   }),
// );

// showitem("Affogato123");
// CafeMenu[20]


// entries.insertAdjacentHTML(
//   "beforeend",
//   `<div id="${id}" class="entry">
//   <h2>${item.name}</h2>
//   <p id="${id}amt">x1</p>
//   </div>`  
// );

// function dif_inject(item) {
//   const entries = document.querySelector(".shoplist-box");
//   entries.insertAdjacentHTML(
//     "beforeend",
//     `<div id="1" class="entry"> 
//         <h2>Chocolate Dulce de Leche Cake</h2>
//         <p id="${id}amt">x1</p>
//         <p>$${item.price}</p>
//       </div>
//       <div id="s" class="entry">   
//           <h2>${item.name}</h2>
//           <h2>Chocolate Dulce de Leche Cake</h2>
//           <p id="${id}amt">x1</p>
//       </div> 
//     </div>`,
//   );
// }
// 

function dif_showitem(item) {
  const shoplist = document.querySelector("#entries");
  shoplist.insertAdjacentHTML(
    "beforeend",
  `<div id="entries">
    <div id="1" class="entry">   
      <h2>${item.name}</h2>
      <h4 id="gapspace">.......</h4>
      <p id="amt">x${item.stock}</p>
      <h4 id="gapspace">.......</h4>
      <p>${item.price}</p>
    </div>   
  </div> `,
  );
  
}
function dif_total(item) {
  const shoplist = document.querySelector("#entries");
  shoplist.insertAdjacentHTML(
    "beforeend",
  `<div class="entry">   
      <h2>Total Price</h2>
      <h4 id="gapspace">.......</h4>
      <h2>$${item}</h2>
  </div>`,
  );
  
}
CafeMenu.forEach(dif_showitem);
let money = 0;
CafeMenu.forEach((item) => {
  for (i = 0; item.stock > 0; i++) {
    money = money + item.price;
    item.stock--;
  dif_total(money); 
  }
   
}

);
dif_total(money); 
// for (let i = 0; i < CafeMenu.length; i++) {
//   inject(CafeMenu[i]);
//   // inject(CafeMenu[0]); 
// }

// let money = item.price;
// for (i = 0; item.stock > 0; i++) {
//   money = money + item.price;
//   item.stock = item.stock - 1;

// }
// dif_total(money);  