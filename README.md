# Meghith Sunil T — Developer Portfolio

A modern, minimalist futuristic developer portfolio built with React, Vite, Tailwind CSS, and React Icons.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **React Icons**

## Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf
├── src/
│   ├── components/
│   ├── data/
│   ├── layout/
│   ├── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## EmailJS Configuration (Optional)

The contact form in `src/sections/Contact.jsx` is prepared for EmailJS REST API integration. Set the following environment variables in `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```
