const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const addBtn = document.getElementById("addBookBtn");
const bookContainer = document.getElementById("bookContainer");

addBtn.addEventListener("click", addBook);

function addBook() {
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (title === "" || author === "") {
        alert("Please fill in both fields");
        return;
    }

    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    const text = document.createElement("span");
    text.textContent = `Title: ${title} | Author: ${author}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        bookCard.remove();
    });

    bookCard.appendChild(text);
    bookCard.appendChild(deleteBtn);
    bookContainer.appendChild(bookCard);

    titleInput.value = "";
    authorInput.value = "";
}