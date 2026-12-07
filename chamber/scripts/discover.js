import { attractions } from "../data/discovery.mjs";
console.log(attractions);

const discoverContainer = document.querySelector("#discover-container");
attractions.forEach((attraction) => {
    const card = document.createElement("section");
    card.classList.add("discover-card");
    const name = document.createElement("h2");
    name.textContent = attraction.name;
    const image = document.createElement("img");
    image.src = `images/discovery/${attraction.image}`;
    image.alt = attraction.imageAlt;
    image.loading = "lazy";
    image.width = 300;
    image.height = 200;
    const address = document.createElement("address");
    address.textContent = attraction.address;
    const description = document.createElement("p");
    description.textContent = attraction.description;
    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(address);
    card.appendChild(description);
    discoverContainer.appendChild(card);

});