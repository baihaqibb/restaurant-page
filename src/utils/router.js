import Navbar from "../components/navbar.js";
import Home from "../pages/home.js";
import Menu from "../pages/menu.js";
import About from "../pages/about.js";
import Contact from "../pages/contact.js";
import Footer from "../components/footer.js";

const loadPage = (page) => {
  const body = document.body;
  body.textContent = "";

  body.appendChild(Navbar(page));
  switch (page) {
    case "Home":
      body.appendChild(Home());
      break;
    case "Menu":
      body.appendChild(Menu());
      break;
    case "About":
      body.appendChild(About());
      break;
    case "Contact":
      body.appendChild(Contact());
      break;
    default:
      console.error("404: Page not found");
      break;
  }
  body.appendChild(Footer());
};

export { loadPage };
