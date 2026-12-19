const removeIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="5" y1="13" x2="19" y2="13" />
    </svg>
`;

const markAsReadIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 7.5C9.8 6.1 6.7 5.5 3 5.5v13c3.7 0 6.8.6 9 2.2" />
        <path d="M12 7.5c2.2-1.4 5.3-2 9-2v13c-3.7 0-6.8.6-9 2.2" />
        <path d="M12 7.5v13.2" />
    </svg>
`;

const markAsUnreadIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 7.5C9.8 6.1 6.7 5.5 3 5.5v13c3.7 0 6.8.6 9 2.2" />
        <path d="M12 7.5c2.2-1.4 5.3-2 9-2v13c-3.7 0-6.8.6-9 2.2" />
        <path d="M12 7.5v13.2" />
        <path d="M14.5 10h4M14.5 13h4M14.5 16h4" />
    </svg>
`;

function createCard(book) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.id = book.id;

    card.innerHTML = `
        <h3 class="title"></h3>
        <h5 class="author"></h5>
        <p class="pages"></p>
        <p class="read-status"></p>

        <div class="button-group">
            <button type="button" class="remove-card" title="Remove book" aria-label="Remove book">
                ${removeIcon}
            </button>
            <button type="button" class="toggle-read" title="${book.isRead ? "Mark as unread" : "Mark as read"}" aria-label="${book.isRead ? "Mark as unread" : "Mark as read"}">
                ${book.isRead ? markAsUnreadIcon : markAsReadIcon}
            </button>
        </div>
    `;

    // rendering book data with .textContent to prevent XSS
    card.querySelector(".title").textContent = book.title;
    card.querySelector(".author").textContent = book.author;
    card.querySelector(".pages").textContent = `${book.pages} pages`;
    card.querySelector(".read-status").textContent = book.isRead
        ? "read"
        : "not read yet";

    return card;
}

export function renderBooks(books) {
    const container = document.querySelector(".cards-container");
    container.replaceChildren();

    const cards = books.map((book) => createCard(book));
    container.append(...cards);
}
