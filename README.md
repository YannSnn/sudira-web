# Sudira.co.id — Website Redesign (Ladang Lima Layout Template)

A clean, dependency-free HTML, CSS, and JavaScript redesign of **https://www.sudira.co.id/** (`PT. Suryaputra Mandiri Bersaudara`) rebuilt into the exact Ladang Lima layout template and structured for easy editing in **VS Code**.

## Project Structure

```text
sudira-web/
├── index.html              # Halaman Utama (Home)
├── tentang-kami.html       # Profil, Sejarah, Motto S.U.D.I.R.A. & Legalitas
├── floor-coating.html      # Polyurethane (PU), Epoxy, Car-Park & Waterproofing
├── civil-engineering.html  # Arsitektur, Struktur, MEP & Sandwich Panel
├── proyek-artikel.html     # Portofolio Proyek & Artikel Teknis
├── kontak.html             # Alamat Kantor & Formulir Konsultasi WhatsApp
├── assets/
│   └── images/             # Local copies of all Sudira images
├── css/
│   └── styles.css          # Brand color tokens (:root), layout, and responsive styles
├── js/
│   └── main.js             # Sticky header, mobile drawer, modals, carousel, contact form
└── .vscode/
    └── extensions.json     # Recommended VS Code extensions (Live Server)
```

## How to Edit & Preview in VS Code

1. Open **VS Code** and select **File → Open Folder...** → `E:\sudira-web`.
2. Install the recommended **Live Server** extension (`ritwickdey.LiveServer`), then click **Go Live** in the bottom-right status bar (or open `index.html` directly in your browser).

## Quick Customization Tips

- **Colors & Fonts**: Edit the CSS custom properties inside `:root` at the top of `css/styles.css` (e.g., `--brand-primary`).
- **Text & Links**: Edit the sections directly in `index.html`.
- **Images**: All images are stored locally inside `assets/images/`. Replace any file there or update its path in `index.html` and `css/styles.css`.
