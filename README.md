# Shortify - URL Shortener App

A modern, clean URL shortener web application built with React.js, Vite, and Tailwind CSS.

## Features

- ✨ Shorten long URLs instantly using the shrtco.de API
- 📋 Copy shortened URLs to clipboard with one click
- 🗑️ Delete URLs from your list
- 💾 Persistent storage using LocalStorage
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast and lightweight
- 🎨 Beautiful UI with Tailwind CSS

## Tech Stack

- **React.js** - UI library (functional components + hooks)
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **LocalStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Enter a long URL in the input field
2. Click "Shorten URL" button
3. Your shortened URL will appear in the list below
4. Click "Copy" to copy the shortened URL to clipboard
5. Click "Delete" to remove a URL from the list
6. All URLs are automatically saved and will persist after page refresh

## Project Structure

```
shortify/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── Header.jsx
│       ├── UrlForm.jsx
│       ├── UrlList.jsx
│       └── UrlItem.jsx
```

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## License

MIT

## Author

Built with ❤️ using React + Vite + Tailwind CSS
