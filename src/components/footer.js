import "../styles/footer.css";

const Footer = () => {
  const footer = document.querySelector("footer");

  const footerDiv = document.createElement("div");
  footerDiv.classList.add("footer");
  footerDiv.innerHTML = "Copyright \u00A9 2026 The Miaw Company";

  footer.appendChild(footerDiv);
};

export default Footer;
