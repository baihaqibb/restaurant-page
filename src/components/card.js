import "../styles/card.css";
import placeholder from "../assets/miaw.jpg";
import Label from "./label.js";

const Card = (
  title = "Mystery Food",
  labels = ["Vegan", "Spicy"],
  desc = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem iure harum possimus quia sunt accusamus tempore recusandae molestiae voluptatibus cupiditate. Modi non in harum, velit facere aspernatur cumque eos praesentium.",
  price = "too expensive",
  thumbnail,
) => {
  const container = document.createElement("div");
  container.classList.add("card--container");

  const cardImage = document.createElement("div");
  cardImage.classList.add("card--image");
  const image = document.createElement("img");
  image.src = thumbnail ? thumbnail : placeholder;
  cardImage.appendChild(image);

  const cardContent = document.createElement("div");
  cardContent.classList.add("card--content");

  const cardHeader = document.createElement("div");
  cardHeader.classList.add("card--header");
  cardHeader.textContent = title;

  const cardLabels = document.createElement("div");
  cardLabels.classList.add("card--labels");
  labels.forEach((l) => {
    cardLabels.appendChild(Label(l));
  });

  const cardDesc = document.createElement("div");
  cardDesc.classList.add("card--desc");
  cardDesc.textContent = desc;

  const cardPrice = document.createElement("div");
  cardPrice.classList.add("card--price");
  cardPrice.textContent = price;

  cardContent.appendChild(cardHeader);
  cardContent.appendChild(cardLabels);
  cardContent.appendChild(cardDesc);
  cardContent.appendChild(cardPrice);

  container.appendChild(cardImage);
  container.appendChild(cardContent);

  return container;
};

export default Card;
