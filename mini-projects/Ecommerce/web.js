
const getProducts = async () => {

    const response = await fetch("https://dummyjson.com/products?limit=0");

    const data = await response.json();

    const products = data.products;

    const container = document.getElementById("products");

    products.forEach((product) => {

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = product.thumbnail;

        const title = document.createElement("h3");
        title.textContent = product.title;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("h2");
        price.textContent = "$" + product.price;

        card.append(img, title, description, price);

        container.append(card);

    });

};

getProducts();
