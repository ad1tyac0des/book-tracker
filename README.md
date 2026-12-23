# Library

A small browser based book tracker built with vanilla JavaScript. Add books to your library, keep their details together, and mark each one as read or unread.

This project is part of my JavaScript revision. I’m rebuilding my understanding from the fundamentals while practising how to organize a small project into clear modules.

![Screenshot of the Library app](library-screenshot.png)

## Features

- Add a book with its title, author, page count, and read status.
- Mark a book as read or unread.
- Remove a book from the library.
- Open the add-book form with the add button, or close it with **Cancel** or **Escape**.
- Use a responsive layout with reduced-motion support.

## Run locally

The app uses JavaScript modules, so open it through a local web server rather than directly as a `file://` page.

1. Clone this repository and move into the project folder.

   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. Start a local server. For example, if Python is installed:

   ```bash
   python -m http.server 8000
   ```

   On some Windows setups, use `py` instead of `python`.

3. Open [http://localhost:8000](http://localhost:8000) in a modern browser.

You can also use a static server extension such as Live Server in VS Code.

## How to use

1. Select the **Add new book** button.
2. Enter the title, author, and number of pages.
3. Check **I've read this book** if you have finished it, then select **Create Book**.
4. Use the book card buttons to change its read status or remove it.

## Project structure

```text
.
├── index.html       # Page structure and book form
├── style.css        # Layout, visual styles, and responsive rules
└── js/
    ├── main.js      # App entry point
    ├── model.js     # Book data and library operations
    ├── render.js    # Creates and displays book cards
    └── events.js    # Form, dialog, and card interactions
```

## A note about data

Books are stored in a JavaScript array while the page is open. They are not saved to browser storage or a database, so refreshing the page clears the library.

## Built with

- HTML
- CSS
- Vanilla JavaScript (ES modules)

