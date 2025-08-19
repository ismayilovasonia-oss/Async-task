// GET REQUEST
document.getElementById("getProductsBtn").addEventListener("click", async () => {
  const response = await fetch("https://fakestoreapi.com/products/");
  const data = await response.json();

  const productsDiv = document.getElementById("products");
  productsDiv.innerHTML = ""; // clear old results

  data.forEach(product => {
    const card = document.createElement("div");
    card.style.border = "1px solid #ccc";
    card.style.margin = "10px";
    card.style.padding = "10px";
    card.style.width = "200px";
    card.style.display = "inline-block";
    card.style.verticalAlign = "top";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.style.width = "100px";
    img.style.height = "100px";
    img.style.objectFit = "contain";

    const title = document.createElement("h4");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `Price: $${product.price}`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    productsDiv.appendChild(card);
  });
});

// POST REQUEST
document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const newProduct = {
    title: document.getElementById("title").value,
    price: document.getElementById("price").value,
    description: document.getElementById("description").value,
    image: document.getElementById("image").value,
    category: document.getElementById("category").value,
  };

  const response = await fetch("https://fakestoreapi.com/products", {
    method: "POST",
    body: JSON.stringify(newProduct),
    headers: {
      "Content-Type": "application/json"
    }
  });

  const result = await response.json();
  document.getElementById("postResponse").textContent =
    "Server response: " + JSON.stringify(result, null, 2);
});
