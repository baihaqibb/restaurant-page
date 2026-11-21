import "../styles/menu.css";
import Card from "../components/card.js";

const foods = [
  Card(
    "Krabby Patty",
    ["Vegan"],
    "Nickelodeon said that Krabby Patties are vegan, so, i guess...",
    "$4.99",
  ),
  Card(
    "Loaded Fries",
    ["Spicy"],
    "I live in Indo, so yeah, it gotta has sambal instead of your ordinary ketchup",
    "$4.99",
  ),
];

const bevs = [
  Card("Sweet Ice Tea", ["Cold"], "the goat", "$0.99"),
  Card("Chocolate Milkshake", ["Cold", "Milky"], "the goat #2", "$1.99"),
];

const Menu = () => {
  const content = document.createElement("div");
  content.classList.add("content");

  const foodSection = document.createElement("div");
  foodSection.classList.add("section");
  const foodSectionHeader = document.createElement("div");
  foodSectionHeader.classList.add("section--header");
  foodSectionHeader.textContent = "Foods";
  const foodSectionList = document.createElement("div");
  foodSectionList.classList.add("section--list");

  foods.forEach((f) => {
    foodSectionList.appendChild(f);
  });

  const bevSection = document.createElement("div");
  bevSection.classList.add("section");
  const bevSectionHeader = document.createElement("div");
  bevSectionHeader.classList.add("section--header");
  bevSectionHeader.textContent = "Beverages";
  const bevSectionList = document.createElement("div");
  bevSectionList.classList.add("section--list");

  bevs.forEach((b) => {
    bevSectionList.appendChild(b);
  });

  foodSection.appendChild(foodSectionHeader);
  foodSection.appendChild(foodSectionList);

  bevSection.appendChild(bevSectionHeader);
  bevSection.appendChild(bevSectionList);

  content.appendChild(foodSection);
  content.appendChild(bevSection);

  return content;
};

export default Menu;
