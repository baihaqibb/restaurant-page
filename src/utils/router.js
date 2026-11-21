import Navbar from "../components/navbar.js";
import Home from "../pages/home.js";
import Menu from "../pages/menu.js";
import About from "../pages/about.js";
import Contact from "../pages/contact.js";
import Footer from "../components/footer.js";

const loadPage = (page) => {
  Navbar();
  switch (page) {
    case "Home":
      Home();
      break;
    case "Menu":
      Menu();
      break;
    case "About":
      About();
      break;
    case "Contact":
      Contact();
      break;
    default:
      console.error("404: Page not found");
      break;
  }
  Footer();
};

export { loadPage };
