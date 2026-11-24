import "../styles/about.css";
import twoGuys from "../assets/levi-meir-clancy-6WMZWtUS-yE-unsplash.jpg";
import house from "../assets/house.jpg";

const About = () => {
  const content = document.createElement("div");
  content.classList.add("content", "about");

  const container = document.createElement("div");
  container.classList.add("container");

  const section = document.createElement("div");
  section.classList.add("section");
  const header = document.createElement("div");
  header.classList.add("section--header");
  header.textContent = "About Us";
  const content1 = document.createElement("div");
  content1.classList.add("section--content");
  content1.textContent =
    "We're just two guys with crazy ideas. So we made a millennial burger joint. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod soluta deserunt nesciunt qui optio tempore at aliquid omnis hic, exercitationem, eligendi facilis, officia in dolorum. Dolores voluptates molestias incidunt veniam!";
  const content1img = document.createElement("img");
  content1img.src = twoGuys;
  content1.appendChild(content1img);

  const content2 = document.createElement("div");
  content2.classList.add("section--content");
  const content2img = document.createElement("img");
  content2img.src = house;
  content2.appendChild(content2img);
  content2.append(
    "We started in one of our founder's parent's house's basement. Pic is unrelated, this is Walter White's house from Breaking Bad. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod soluta deserunt nesciunt qui optio tempore at aliquid omnis hic, exercitationem, eligendi facilis, officia in dolorum. Dolores voluptates molestias incidunt veniam!",
  );

  section.appendChild(header);
  section.appendChild(content1);
  section.appendChild(content2);

  container.appendChild(section);
  content.appendChild(container);

  return content;
};

export default About;
