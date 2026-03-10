const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50,
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0,
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30,
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15,
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0,
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0,
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15,
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10,
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0,
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40,
  },
];

/*
غلط بس محاوله
const searchInput = document.getElementById("search");
const root = document.getElementById("all-products");

function togglePopup() {
  const ov = document.querySelector(".overlay");
  if (ov.classList.contains("overlay-active")) {
    ov.classList.remove("overlay-active");
  } else {
  
  }
}


function ShowProducts(productsArray) {
  let blocks = [];

  for (let i = 0; i < productsArray.length; i++) {
    const pr = productsArray[i];
    const afterDiscount = pr.discount
      ? (pr.price - (pr.price * pr.discount) / 100).toFixed(2) : pr.price.toFixed(2);

    let block = "<div class='box'>";

    if (pr.discount) {
      block += "<span class='discount'>" + pr.discount + "% OFF</span>";
    }

    block += "<div class='img-box'><img class='images' src='" + pr.image + "'></div>";
    block += "<div class='bottom'>";
    block += "<p>" + pr.title + "</p>";

    block += "<div>";
    if (pr.discount) {
     
      block += "<span>$" + afterDiscount + "</span>";
    }
    block += "</div>";

    block += "<button onclick='addToCart(" + pr.id + ")'>Add to cart</button>";
    block += "</div></div>";

    blocks.push(block);
  }

  root.innerHTML = blocks.join("");
}

ShowProducts(products);

searchInput.addEventListener("input", function () {
  const word = searchInput.value.toLowerCase();
  const match = [];


*/



var searchInput = document.getElementById("search");
var root = document.getElementById("all-products");

function showProducts(list) {
  root.innerHTML = list.map(function (item) {
    var after = item.discount
      ? (item.price - item.price * item.discount / 100).toFixed(2)
      : item.price.toFixed(2);

    return (
      "<div class='box'>" +
      (item.discount > 0
        ? "<span class='discount'>" + item.discount + "% OFF</span>"
        : "<span></span>") +

      "<div class='img-box'>" +
      "<img class='images' src=" + item.image + ">" +
      "</div>" +

      "<div class='bottom'>" +
      "<p>" + item.title + "</p>" +
      "<div>" +
      (item.discount > 0
        ? "<span>$" + after + "</span> <del>$" + item.price.toFixed(3) + "</del>"
        : "<span>$" + after + "</span>") +
      "</div>" +
      "<button onclick='addToCart(" + item.id + ")'>Add to cart</button>" +
      "</div>" +
      "</div>"
    );
  }).join("");
}

showProducts(products);
searchInput.addEventListener("input", function () {
  var word = searchInput.value.toLowerCase();
  var filtered = products.filter(function (p) {
    return p.title.toLowerCase().includes(word);
  });
  showProducts(filtered);
});