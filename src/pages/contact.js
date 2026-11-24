import "../styles/contact.css";
import emailSvg from "../assets/email.svg";
import phoneSvg from "../assets/phone.svg";

const Contact = () => {
  const content = document.createElement("div");
  content.classList.add("content", "contact");

  const container = document.createElement("div");
  container.classList.add("container");

  const section = document.createElement("div");
  section.classList.add("section");
  const header = document.createElement("div");
  header.classList.add("section--header");
  header.textContent = "Contact Us";
  const contactList = document.createElement("div");
  contactList.classList.add("section--contact-list");

  const email = document.createElement("div");
  email.classList.add("section--contact-item");
  const emailIcon = document.createElement("img");
  emailIcon.src = emailSvg;
  email.appendChild(emailIcon);
  email.append("totallyreal@email.lol");

  const phone = document.createElement("div");
  phone.classList.add("section--contact-item");
  const phoneIcon = document.createElement("img");
  phoneIcon.src = phoneSvg;
  phone.appendChild(phoneIcon);
  phone.append("+1-2345-6789");

  contactList.appendChild(email);
  contactList.appendChild(phone);

  section.appendChild(header);
  section.appendChild(contactList);

  container.appendChild(section);
  content.appendChild(container);

  return content;
};

export default Contact;
