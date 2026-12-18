import { library, addBook, removeBook, findBook } from "./model.js";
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

function setupCreateBook() {
    const form = document.querySelector(".create-card-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        addBook(buildBookFromForm(form));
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

function handleRemoveClick(id) {
    removeBook(id);
    renderBooks(library);
}

function handleToggleReadClick(id) {
    findBook(id)?.toggleReadStatus();
    renderBooks(library);
}

// created this separate setup fn to leverage event delegation
function setupCardActions() {
    const container = document.querySelector(".cards-container");

    container.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        if (!card) return;

        const id = card.dataset.id;
        if (e.target.closest(".remove-card")) {
            handleRemoveClick(id);
        } else if (e.target.closest(".toggle-read")) {
            handleToggleReadClick(id);
        }
    });
}

export function initEvents() {
    setupCreateBook();
    setupShowDialog();
    setupHideDialog();
    setupCardActions();
}