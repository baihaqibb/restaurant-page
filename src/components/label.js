import "../styles/label.css";

const Label = (text) => {
  const container = document.createElement("span");
  container.classList.add("label");
  container.textContent = text;
  return container;
};

export default Label;
