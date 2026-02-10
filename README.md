# The Araku Cafe

A premium single-page restaurant website built with Next.js 14, Tailwind CSS, and Framer Motion. This project showcases the authentic flavors of Araku Valley with a luxury dining experience in Tirupati.

## Features

- **Cinematic Hero**: Full-screen parallax background with smooth scroll indicators.
- **Menu Showcase**: Sticky category navigation, search, advanced filtering (Veg/Non-Veg), and Quick View modal.
- **Signature Carousel**: Auto-rotating slider highlighting chef's specials with Ken Burns effect.
- **Order & Reservations**: Split-screen interface for online ordering (Delivery/Pickup) and table booking.
- **Testimonials**: Masonry-style reviews with animated statistics counters.
- **About Section**: Brand storytelling with integrated Google Map.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Playfair Display (Serif), Cinzel (Display), Lato (Sans)

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/araku-cafe.git
    cd araku-cafe
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Build for Production

This project is optimized for production deployment on Vercel or Netlify.

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                  # Next.js App Router pages and layout
├── components/           # Reusable UI components
│   ├── hero/             # Hero section components
│   ├── menu/             # Menu showcase, filters, modal
│   ├── home/             # Featured sections (Carousel, Testimonials)
│   ├── about/            # About section & Map
│   ├── reservations/     # Order & Reservation split-screen
│   └── layout/           # Footer, Navbar (if applicable)
├── data/                 # Static data (menu items, categories)
└── styles/               # Global styles & Tailwind config
```

## License

This project is licensed under the MIT License.
