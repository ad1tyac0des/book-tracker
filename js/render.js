import { library } from "./model.js";

export function renderBooks() {
    const cards = library.map((book) => {
        return `<div class="card">
                    <h3 class="title">${book.title}</h3>
                    <h5 class="author">${book.author}</h5>
                    <p class="pages">${book.pages} pages</p>
                    <p class="read-status">${book.isRead ? "read" : "not read yet"}</p>

                    <div class="button-group">
                        <button type="button" class="remove-card">Remove</button>
                        <button type="button" class="toggle-read">Mark as Unread</button>
                    </div>
                </div>`;
    });

    document.querySelector(".cards-container").innerHTML = cards.join("");
}
