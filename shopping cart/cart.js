/*
  Name: Ali Haider
  Reg No: 2603458
  Date: 15-12-2026
  Description: cart.js - builds the product cards and runs the shopping cart saved in localStorage (Lab 13 Task 4)
*/
// the cart is an array of { id, qty }; load the saved one or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// formats a number as money: 85000 -> "Rs. 85,000"
const money = (n) => "Rs. " + n.toLocaleString();

// returns the product object that has this id
const findProduct = (id) => products.find(p => p.id === id);

// creates one card per product - nothing is typed in the HTML
function showProducts() {
  const box = document.getElementById("products");
  box.innerHTML = "";
  products.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "product";

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.name;

    const h3 = document.createElement("h3");
    h3.textContent = p.name;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = money(p.price);

    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p.id));

    card.append(img, h3, price, btn);
    box.appendChild(card);
  });
}

// adds one item: if the line already exists increase qty, else add a new line
function addToCart(id) {
  const line = cart.find(l => l.id === id);
  if (line) line.qty++;
  else cart.push({ id: id, qty: 1 });
  saveAndShow();
}

// changes quantity by +1 / -1; removes the line when qty reaches 0
function changeQty(id, step) {
  const line = cart.find(l => l.id === id);
  if (!line) return;
  line.qty += step;
  if (line.qty <= 0) removeLine(id);
  else saveAndShow();
}

// removes a whole line from the cart
function removeLine(id) {
  cart = cart.filter(l => l.id !== id);
  saveAndShow();
}

// saves the cart as JSON text and redraws it
function saveAndShow() {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// small helper to make a button
function makeBtn(text, cls, onClick) {
  const b = document.createElement("button");
  b.textContent = text;
  if (cls) b.className = cls;
  b.addEventListener("click", onClick);
  return b;
}

// draws the cart table, the total and the badge in the header
function showCart() {
  const body = document.getElementById("cartBody");
  body.innerHTML = "";
  let total = 0, count = 0;

  cart.forEach(function (line) {
    const p = findProduct(line.id);
    const amount = p.price * line.qty;
    total += amount;
    count += line.qty;

    const tr = document.createElement("tr");
    const tdName = document.createElement("td");
    tdName.textContent = p.name;

    const tdQty = document.createElement("td");
    tdQty.className = "qty";
    const qtyNum = document.createElement("span");
    qtyNum.textContent = line.qty;
    tdQty.append(makeBtn("−", "", () => changeQty(line.id, -1)), qtyNum, makeBtn("+", "", () => changeQty(line.id, 1)));

    const tdAmt = document.createElement("td");
    tdAmt.textContent = money(amount);

    const tdDel = document.createElement("td");
    tdDel.appendChild(makeBtn("✕", "btn red", () => removeLine(line.id)));

    tr.append(tdName, tdQty, tdAmt, tdDel);
    body.appendChild(tr);
  });

  document.getElementById("emptyMsg").style.display = cart.length === 0 ? "block" : "none";
  document.getElementById("total").textContent = "Total: " + money(total);
  document.getElementById("badge").textContent = count;
}

// Empty cart button
document.getElementById("emptyBtn").addEventListener("click", function () {
  cart = [];
  saveAndShow();
});

// Checkout button: shows the total, or a message if the cart is empty
document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) { alert("Your cart is empty"); return; }
  const total = cart.reduce((sum, l) => sum + findProduct(l.id).price * l.qty, 0);
  alert("Your total is " + money(total));
});

showProducts();
showCart();