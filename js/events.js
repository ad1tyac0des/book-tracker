import { addBook, library } from "./model.js";
import { renderBooks } from "./render.js";

function buildBookFromForm(form) {
    const formData = new FormData(form);

    return {
        title: formData.get("title"),
        author: formData.get("author"),
        pages: Number(formData.get("pages")),
        isRead: formData.has("isRead")
    };
}

function createBook() {
    const form = document.querySelector(".create-card-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const book = buildBookFromForm(form);

        addBook(book);
        form.reset();
        hideFormDialog();
        renderBooks(library);    
    });
}

function showFormDialog() {
    const formContainer = document.querySelector(".form-container");
    formContainer.style.display = "flex";
}

function hideFormDialog() {
    const formContainer = document.querySelector(".form-container");
    formContainer.style.display = "none";
}

function setupShowDialog() {
    const createCardButton = document.querySelector(".create-card");
    createCardButton.addEventListener("click", showFormDialog);
}

function setupHideDialog() {
    const formContainer = document.querySelector(".form-container");
    const cancelCardButton = document.querySelector(".cancel-card");

    cancelCardButton.addEventListener("click", hideFormDialog);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && formContainer.style.display === "flex") {
            hideFormDialog();
        }
    });
}

export function initEvents() {
    createBook();
    setupShowDialog();
    setupHideDialog();
}