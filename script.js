const input = document.getElementById("textInput");
const button = document.getElementById("myButton");

// текст кнопки змінюється під час введення
input.addEventListener("input", () => {
  button.textContent = input.value;
});

const image = document.getElementById("myImage");
image.src = "image1.jpg";

const link = document.getElementById("myLink");
const linkImage = document.getElementById("linkImage");

link.href = "https://uk.wikipedia.org";
linkImage.setAttribute("alt", "Опис зображення");

const list = document.getElementById("myList");
list.firstElementChild.textContent = "Новий текст першого елемента";
