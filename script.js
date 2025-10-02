//!get all the images

const imagesEl = document
  .getElementById("imageGallary")
  .querySelectorAll("img");

//! create an array to store images by alice

let imagesByAlice = [];

//! use getattribute to filter images by authod alice

imagesEl.forEach((img) => {
  const author = img.getAttribute("data-author");
  console.log(author);
  if (author === "alice") {
    imagesByAlice.push(img);
  }
});

imagesByAlice.forEach((img) => console.log(img));

//! hide images that are not by alice

imagesEl.forEach((img) => {
  if (!imagesByAlice.includes(img)) {
    img.style.display = "none";
  }
});
