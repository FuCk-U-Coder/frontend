// let card = document.getElementById("cards");

const products = [
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
  { title: "Chair", price: 2500, image: "image/121.png" },
  { title: "Table", price: 4500, image: "image/121.png" },
  { title: "Sofa", price: 8500, image: "image/121.png" },
  { title: "Lamp", price: 1200, image: "image/121.png" },
];

const container = document.getElementById("cards");

products.forEach((product) => {
  const cards = `
      <li>
        <div class="a">
           
            <img src="${product.image}" alt="${product.title}">
 <div class="peras">
            <p>${product.title}</p>
            <p>Rs. ${product.price}/-</p>
        </div>
        </div>
      </li>
    `;
  container.innerHTML += cards;
});




//==============================Nav==============================Open=================
function open() {
    document.getElementById("anchors").style.display ="block"
}
function close() {
     document.getElementById("anchors").style.display ="none"
  }
