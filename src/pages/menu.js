import "../styles/menu.css";
import Card from "../components/card.js";
import foodKrabbyPatty from "../assets/krabby-patty.jpg";
import foodLoadedFries from "../assets/nahima-aparicio-PrOraTAsGsY-unsplash.jpg";
import bevIcedTea from "../assets/food-photographer-jennifer-pallian-sSnCZlEWN5E-unsplash.jpg";
import bevChocoMilkshake from "../assets/jonathan-borba-7TeR1A1MUpM-unsplash.jpg";

const foods = [
  Card(
    "Krabby Patty",
    ["Vegan"],
    "Nickelodeon said that Krabby Patties are vegan, so, i guess...",
    "$4.99",
    foodKrabbyPatty,
  ),
  Card(
    "Loaded Fries",
    ["Spicy"],
    "I live in Indo, so yeah, it gotta has sambal instead of your ordinary ketchup",
    "$4.99",
    foodLoadedFries,
  ),
];

const bevs = [
  Card("Sweet Ice Tea", ["Cold"], "the goat", "$0.99", bevIcedTea),
  Card(
    "Chocolate Milkshake",
    ["Cold", "Milky"],
    "the goat #2",
    "$1.99",
    bevChocoMilkshake,
  ),
];

const Menu = () => {
  const content = document.createElement("div");
  content.classList.add("content", "menu");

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
