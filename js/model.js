export const library = [];

function Book(title, author, pages, isRead) {
    if (!new.target)
        throw Error("Must use the 'new' operator to call the constructor");

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
}

Book.prototype.toggleReadStatus = function () {
    this.isRead = !this.isRead;
}

export function addBook({ title, author, pages, isRead }) {
    const book = new Book(title, author, pages, isRead);
    library.push(book);
}

export function removeBook(id) {
    library = library.filter((book) => book.id !== id);
}

export function findBook(id) {
    return library.find((book) => book.id === id);
}
