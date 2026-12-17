const library = [];

function Book(title, author, pages, isRead) {
    if (!new.target) throw Error("Must use the 'new' operator to call the constructor")

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
};

Book.prototype.toggleReadStatus = function() {
    this.isRead = !this.isRead;
}

function addBookToLibrary(title, author, pages, isRead) {
    const book = new Book(title, author, pages, isRead);
    library.push(book);
}

addBookToLibrary("Atomic Habits", "James Clear", 306, true);
addBookToLibrary("Ikigai", "Héctor García", 208, false);

function displayCards() {
    const cards = library.map((book) => {
        return `<div class="card">
            <h3 class="title">${book.title}</h3>
            <h5 class="author">${book.author}</h5>
            <p class="pages">${book.pages} pages</p>
            <div class="read-status-group">
                <p class="read-status">${book.isRead ? "read" : "not read yet"}</p>
            </div>
        </div>`;
    });

    const createCardMarkup = `<button class="create-card" type="button">
                <svg width="60px" height="60px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="24" fill="none" />
                    <path d="M12 6V18" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M6 12H18" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>`

    document.querySelector(".cards-container").innerHTML = createCardMarkup + cards.join("");
}

function createBook() {
    const form = document.querySelector(".create-card-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        const book = {
            title: formData.get("title"),
            author: formData.get("author"),
            pages: formData.get("pages"),
            isRead: formData.has("isRead")
        }

        addBookToLibrary(book.title, book.author, book.pages, book.isRead);
        displayCards();
        showFormDialog();
    });
}

function showFormDialog() {
    const formContainer = document.querySelector(".form-container");
    const createCardButton = document.querySelector(".create-card");
    createCardButton.addEventListener("click", () => {
        formContainer.style.display = "flex";
    })
}

function hideFormDialog() {
    const formContainer = document.querySelector(".form-container");
    const cancelButton = document.querySelector(".cancel-card");
    cancelButton.addEventListener("click", () => {
        formContainer.style.display = "none";
    })

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && formContainer.style.display === "flex") {
            formContainer.style.display = "none";
        }
    })
}


displayCards();
createBook();
showFormDialog();
hideFormDialog();