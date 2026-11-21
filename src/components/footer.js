import "../styles/footer.css";

const Footer = () => {
  const footerDiv = document.createElement("div");
  footerDiv.classList.add("footer");
  footerDiv.innerHTML = "Copyright \u00A9 2026 The Miaw Company";

  return footerDiv;
};

export default Footer;
