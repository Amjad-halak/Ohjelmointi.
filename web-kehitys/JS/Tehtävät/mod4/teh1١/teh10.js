"use strict";

const section = document.getElementById("pictures");
const dialog = document.querySelector("dialog");
const span = document.querySelector("dialog span");
const modalImg = document.querySelector("dialog img");

for (let pic of picArray) {
  const article = document.createElement("article");
  article.classList.add("card");

  const h2 = document.createElement("h2");
  h2.textContent = pic.title;

  const figure = document.createElement("figure");

  const img = document.createElement("img");
  img.src = pic.image.medium;
  img.alt = pic.title;

  const figcaption = document.createElement("figcaption");
  figcaption.textContent = pic.caption;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  const p = document.createElement("p");
  p.textContent = pic.description;

  article.appendChild(h2);
  article.appendChild(figure);
  article.appendChild(p);

  function openModal() {
    modalImg.src = pic.image.large;
    modalImg.alt = pic.title;
    dialog.showModal();
  }

  article.addEventListener("click", openModal);

  section.appendChild(article);
}

function closeModal() {
  dialog.close();
}

span.addEventListener("click", closeModal);