# VicCraft

VicCraft is a responsive single-page website for an independent barber in Lagos, Nigeria. The site presents the barber's services, work gallery, location information, and an appointment request form that opens a pre-filled WhatsApp message.

## Features

- Responsive desktop and mobile navigation
- Barber introduction and service menu
- Image gallery with a full-screen lightbox
- Appointment form with date validation
- WhatsApp appointment requests
- Form submission support through Formspree
- Scroll reveal animations
- Accessible navigation and status feedback

## Project structure

```text
.
|-- index.html                 # Page structure and content
|-- styles.css                 # Layout, styling, and responsive rules
|-- script.js                  # Navigation, booking, gallery, and animation behavior
|-- IMG-20260406-WA0047.jpg    # Local gallery image
|-- IMG-20260406-WA0050.jpg    # Local image asset
`-- README.md
```

## Run locally

This project does not require a build step or package installation.

1. Clone or download the repository.
2. Open `index.html` in a browser.

For a better local development experience, serve the folder with an extension such as Live Server or with Python:

```powershell
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Customize

### WhatsApp

Update the phone number in both [index.html](index.html) and [script.js](script.js) if it changes.

- `index.html`: update contact links and the displayed phone number.
- `script.js`: update `WHATSAPP_NUMBER` using country code and digits only:

```javascript
const WHATSAPP_NUMBER = "2348156045784";
```

### Booking form

The form uses a Formspree endpoint in [index.html](index.html):

```html
<form id="booking-form" action="https://formspree.io/f/xdezpnla" method="POST">
```

Replace it with your own Formspree form endpoint. Appointment submissions are also turned into a WhatsApp message by [script.js](script.js).

### Images

The hero, introduction, and several gallery images use Unsplash URLs in [index.html](index.html). Replace those URLs with licensed or owned images before publishing. The current gallery includes one local project image and may also include placeholder photography.

### Social links

TikTok and Facebook links are placeholders. Add the real profile URLs to [index.html](index.html) and remove the matching `data-placeholder-link` attributes.

## Deployment

Because this is a static website, it can be deployed on GitHub Pages, Netlify, Cloudflare Pages, or any static web host.

For GitHub Pages:

1. Push the project to a GitHub repository.
2. Open **Settings > Pages**.
3. Select the `main` branch and the repository root.
4. Save and wait for GitHub Pages to publish the site.
