# Chishtiya Academy — Refactored Project

## Folder structure

```text
chishtiya-academy-refactored/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
```

## Run the website

1. Extract the folder.
2. Open `index.html` in your browser, or open the folder in VS Code.
3. Recommended: run it with the VS Code **Live Server** extension.

## Where to edit

- `index.html` — page shell, header, navigation, footer and assistant layout.
- `css/style.css` — all design, responsive layout and theme colours.
- `js/app.js` — page content, courses, navigation, forms, search, FAQ, theme switch and assistant.
- `assets/` — place your own images and other local assets here.

## Change the website colours

At the top of `css/style.css`, edit the variables inside `:root`:

```css
--bg: #080d1b;
--surface: #101a2e;
--primary: #f7d477;
--accent: #55c7ff;
--purple: #9874ff;
--text: #f8faff;
```

The admission and contact forms are demo-only. They do not send data to a server. The robot assistant uses prepared offline replies unless you connect a secure backend at `/api/chat`.
