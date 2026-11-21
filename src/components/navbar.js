import "../styles/navbar.css";
import logoSvg from "../assets/chef-hat.svg";
import { loadPage } from "../utils/router.js";

const Navbar = (currentPage = "") => {
  const navbarDiv = document.createElement("div");
  navbarDiv.classList.add("navbar");

  const logo = document.createElement("div");
  logo.classList.add("logo");
  logo.addEventListener("click", () => {
    loadPage("Home");
  });
  const logoIcon = document.createElement("img");
  logoIcon.classList.add("logo--icon");
  logoIcon.src = logoSvg;
  const logoText = document.createElement("div");
  logoText.classList.add("logo--text");
  const logoSpan = document.createElement("span");
  logoSpan.textContent = "Miaw";
  logoText.appendChild(logoSpan);
  logoText.append("staurant");
  logo.appendChild(logoIcon);
  logo.appendChild(logoText);

  const links = document.createElement("nav");
  links.classList.add("links");
  const homeBtn = document.createElement("button");
  homeBtn.textContent = "Home";
  homeBtn.classList.add(
    "links--home",
    currentPage === "Home" ? "current" : null,
  );
  homeBtn.addEventListener("click", () => {
    loadPage("Home");
  });
  const menuBtn = document.createElement("button");
  menuBtn.textContent = "Menu";
  menuBtn.classList.add(
    "links--menu",
    currentPage === "Menu" ? "current" : null,
  );
  menuBtn.addEventListener("click", () => {
    loadPage("Menu");
  });
  const aboutBtn = document.createElement("button");
  aboutBtn.textContent = "About";
  aboutBtn.classList.add(
    "links--about",
    currentPage === "About" ? "current" : null,
  );
  aboutBtn.addEventListener("click", () => {
    loadPage("About");
  });
  const contactBtn = document.createElement("button");
  contactBtn.textContent = "Contact";
  contactBtn.classList.add(
    "links--contact",
    currentPage === "Contact" ? "current" : null,
  );
  contactBtn.addEventListener("click", () => {
    loadPage("Contact");
  });
  links.appendChild(homeBtn);
  links.appendChild(menuBtn);
  links.appendChild(aboutBtn);
  links.appendChild(contactBtn);

  navbarDiv.appendChild(logo);
  navbarDiv.appendChild(links);

  return navbarDiv;
};

export default Navbar;
