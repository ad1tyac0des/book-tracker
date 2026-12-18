const removeIcon = `
    <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Remove">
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

export function renderBooks(books) {
    const cards = books.map((book) => {
        return `
            <div class="card" data-id="${book.id}">
                <h3 class="title">${book.title}</h3>
                <h5 class="author">${book.author}</h5>
                <p class="pages">${book.pages} pages</p>
                <p class="read-status">${book.isRead ? "read" : "not read yet"}</p>

                <div class="button-group">
                    <button type="button" class="remove-card" title="Remove book">${removeIcon}</button>
                    <button type="button" class="toggle-read" title="${book.isRead ? "Mark as unread" : "Mark as read"}">
                        ${book.isRead ? markAsUnreadIcon : markAsReadIcon}
                    </button>
                </div>
            </div>
        `;
    });

    document.querySelector(".cards-container").innerHTML = cards.join("");
}
