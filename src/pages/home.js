import "../styles/home.css";
import mapImg from "../assets/alamat jokowi riil.png";
import { loadPage } from "../utils/router.js";

const Home = () => {
  const content = document.createElement("div");
  content.classList.add("content", "home");

  const heroSection = document.createElement("div");
  heroSection.classList.add("hero");

  const heroText = document.createElement("div");
  heroText.classList.add("hero--text");
  heroText.append("A ");
  const heroTextSpan = document.createElement("span");
  heroTextSpan.textContent = "Miaw";
  heroText.appendChild(heroTextSpan);
  heroText.append("thful of World's Best Gourmet Experience");
  heroText.appendChild(document.createElement("br"));
  heroText.append("Coming Straight Out of Our Kitchen.");

  const ctaButton = document.createElement("button");
  ctaButton.classList.add("btn", "btn--primary", "btn--xl");
  ctaButton.textContent = "Our Menu";
  ctaButton.addEventListener("click", () => {
    loadPage("Menu");
  });

  heroSection.appendChild(heroText);
  heroSection.appendChild(ctaButton);

  const locationSection = document.createElement("div");
  locationSection.classList.add("location");

  const locationHeader = document.createElement("div");
  locationHeader.classList.add("location--header");
  locationHeader.textContent = "Visit us at:";

  const locationContent = document.createElement("div");
  locationContent.classList.add("location--content");

  const locationDetails = document.createElement("div");
  locationDetails.classList.add("location--details");
  locationDetails.append(
    "Jl. Kutai Utara No.1, Sumber, Kec. Banjarsari, Kota Surakarta, Jawa Tengah 57138",
  );
  locationDetails.appendChild(document.createElement("br"));
  locationDetails.appendChild(document.createElement("br"));
  locationDetails.append("Open hours: 08.00-22.00 (all day)");

  const locationMap = document.createElement("img");
  locationMap.classList.add("location--map");
  locationMap.src = mapImg;

  locationContent.appendChild(locationDetails);
  locationContent.appendChild(locationMap);

  locationSection.appendChild(locationHeader);
  locationSection.appendChild(locationContent);

  content.appendChild(heroSection);
  content.appendChild(locationSection);

  return content;
};

export default Home;
