// Smart Shopping Cart — JavaScript ES6+ assignment
// Run with: node index.js

const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 },
];

const cart = [];
const money = (amount) => amount.toFixed(2);
const line = (title) => console.log(`\n--- ${title} ---`);

function displayProducts() {
  for (const product of products) {
    console.log(`${product.name} - Rs.${product.price}`);
  }
}

function getProductNames() {
  return products.map(({ name }) => name);
}

function filterByPrice(maxPrice) {
  return products.filter(({ price }) => price <= maxPrice);
}

function findProduct(id) {
  return products.find((product) => product.id === id);
}

function addToCart(id) {
  const product = findProduct(id);
  if (!product) {
    console.log("Product not found");
    return false;
  }
  if (product.stock <= 0) {
    console.log("Out of stock");
    return false;
  }

  cart.push({ id: product.id, name: product.name, price: product.price });
  product.stock -= 1;
  console.log(`${product.name} added to cart.`);
  return true;
}

function displayCart() {
  if (cart.length === 0) {
    console.log("Cart is empty.");
    return;
  }
  cart.forEach(({ name, price }, index) => {
    console.log(`${index + 1}. ${name} - Rs.${price}`);
  });
}

function calculateTotal() {
  let total = 0;
  for (const item of cart) total += item.price;
  return total;
}

function generateBill(discountRate = 0.10) {
  const subtotal = calculateTotal();
  const discount = subtotal * discountRate;
  const finalTotal = subtotal - discount;
  console.log(`Subtotal: Rs.${money(subtotal)}`);
  console.log(`Discount (${discountRate * 100}%): Rs.${money(discount)}`);
  console.log(`Final total: Rs.${money(finalTotal)}`);
  return { subtotal, discount, finalTotal };
}

// Inventory exercises always use a fresh copy so they cannot affect checkout.
const copyInventory = () => products.map((product) => ({ ...product }));

function runInventoryExercises() {
  let inventory = copyInventory();
  inventory.push({ id: 6, name: "Charger", price: 700, stock: 12 });
  console.log(`Task 11 push: ${inventory.length} products; last: ${inventory.at(-1).name}`);

  inventory = copyInventory();
  const removedLast = inventory.pop();
  console.log(`Task 12 pop: ${removedLast.name} removed; ${inventory.length} remain`);

  inventory = copyInventory();
  inventory.unshift({ id: 6, name: "Charger", price: 700, stock: 12 });
  console.log(`Task 13 unshift: first: ${inventory[0].name}; ${inventory.length} products`);

  inventory = copyInventory();
  const removedFirst = inventory.shift();
  console.log(`Task 14 shift: ${removedFirst.name} removed; ${inventory.length} remain`);

  inventory = copyInventory();
  const firstThree = inventory.slice(0, 3);
  console.log(`Task 15 slice: ${firstThree.map(({ name }) => name).join(", ")}; original length: ${inventory.length}`);

  inventory = copyInventory();
  const [removedKeyboard] = inventory.splice(2, 1);
  console.log(`Task 16 splice: ${removedKeyboard.name} removed; ${inventory.length} remain`);

  inventory = copyInventory();
  const mouse = inventory.find(({ id }) => id === 2);
  console.log("Task 17 for...in (Mouse):");
  for (const key in mouse) console.log(`${key}: ${mouse[key]}`);

  inventory = copyInventory();
  const discountedProducts = inventory.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }));
  const discountedMouse = discountedProducts.find(({ id }) => id === 2);
  console.log(`Task 18 map: Mouse: Rs.${discountedMouse.price}; original price: Rs.${inventory.find(({ id }) => id === 2).price}`);

  const editableMouse = { ...products.find(({ id }) => id === 2) };
  editableMouse.category = "Electronics";
  console.log("Object challenge — category added:", editableMouse);
  editableMouse.price = 550;
  console.log("Object challenge — price updated:", editableMouse);
  delete editableMouse.category;
  console.log("Object challenge — category deleted:", editableMouse);
}

function runMainAssignment() {
  line("Task 1 | Understand the dataset");
  console.log("First product:", products[0]);
  console.log("First product name:", products[0].name);
  console.log(`${products.length} products`);
  console.log("Out of stock:", products.find(({ stock }) => stock === 0).name);

  line("Task 2 | Display all products");
  displayProducts();

  line("Task 3 | Extract product names");
  console.log(getProductNames());

  line("Task 4 | Affordable products (Rs.2000 or less)");
  for (const { name, price } of filterByPrice(2000)) {
    console.log(`${name} - Rs.${price}`);
  }

  line("Task 5 | Search by product ID");
  console.log(findProduct(3));
  console.log(findProduct(100) ?? "Product not found");

  line("Task 6 | Products in stock");
  products.filter(({ stock }) => stock > 0).forEach(({ name }) => console.log(name));

  line("Task 7 | Destructuring");
  for (const { name, price } of products) console.log(`${name} - Rs.${price}`);
  const [first, second] = products;
  console.log(`First two products: ${first.name}, ${second.name}`);

  line("Task 8 | Add products to cart");
  addToCart(2);
  addToCart(3);
  addToCart(4);
  addToCart(100);

  line("Task 9 | Display cart");
  displayCart();

  line("Task 10 | Generate bill");
  generateBill();

  line("Checkpoint");
  console.log("Products:", products.length, "| Cart:", cart.length);
  console.log("Mouse stock:", findProduct(2).stock, "| Keyboard stock:", findProduct(3).stock);

  line("Tasks 11–18 | Inventory practice and object challenge");
  runInventoryExercises();

  line("Additional checks");
  const emptyCartTotal = (() => {
    const savedCart = cart.splice(0, cart.length);
    const total = calculateTotal();
    cart.push(...savedCart);
    return total;
  })();
  console.log(`Empty cart total: Rs.${money(emptyCartTotal)}`);
  console.log("All assignment tasks completed.");
}

runMainAssignment();

module.exports = {
  products,
  cart,
  displayProducts,
  getProductNames,
  filterByPrice,
  findProduct,
  addToCart,
  displayCart,
  calculateTotal,
  generateBill,
  copyInventory,
};
