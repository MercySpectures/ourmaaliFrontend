# Ourmaali E-Commerce Frontend 🌿

Welcome to the frontend repository for **Ourmaali** — an India-based, premium online organic plant care store. Crafted beautifully for users in Indore and nationwide, this application is a modern, high-performance e-commerce storefront designed to offer 100% natural, scientifically formulated plant nutrition sprays, botanical protectors, and organic soil mixes.

## 🌟 Key Features

*   **Ugaoo-Inspired Premium UI:** A meticulously crafted, responsive design featuring a double-row header navigation, sleek search bars, and an announcement ticker.
*   **Live Search Autocomplete:** Real-time client-side product search that filters and suggests results instantly with thumbnails as the user types.
*   **Interactive Plant Care Blueprint:** A custom-built SVG bio-network animation section. Hovering over product nodes lights up connected plant elements (leaves, soil, roots) with glowing pulsed animations and dashed flow lines.
*   **Happy Farmers / Customers Carousel:** A stunning horizontal gallery showcasing lifestyle imagery of Indian farmers and plant parents, complete with subtle hover lift interactions.
*   **Custom Green Gifting Studio:** An interactive multi-step wizard allowing users to build a custom gift box by selecting a plant, planter, care spray, and writing a customized note.
*   **Smart Category Filters:** Sleek, pill-shaped filtering tabs (`Plants`, `Seeds`, `Plant Care`, `GrowTabs`, etc.) rendering products neatly via responsive CSS grids.
*   **Dynamic Cart & Checkout:** Includes a sticky cart summary, real-time "Free Delivery" progress bar, and an interactive UPI Payment QR Scanner mock for checkout flow.
*   **Local Pincode Verifier:** Product detail pages include a specialized input that instantly verifies whether the user is eligible for Same-Day Indore Delivery based on their Pincode (`452***`).

## 🛠️ Technology Stack

*   **Framework:** [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/) for robust static typing.
*   **Styling:** Pure Vanilla CSS (`App.css`) optimized heavily with native CSS variables and modern Grid/Flexbox layouts. No heavy external UI frameworks.
*   **Animations:** [Framer Motion](https://www.framer.com/motion/) for page transitions and micro-interactions.
*   **Icons:** [Lucide React](https://lucide.dev/) for clean, consistent iconography.

## 📂 Project Structure

```
ourmaali-frontend/
├── public/                # Static assets (images, icons)
├── src/
│   ├── components/        # Reusable UI components (Header, Footer, ProductCard)
│   ├── context/           # React Context providers (CartContext)
│   ├── data/              # Mock product databases and catalog state
│   ├── pages/             # Main Route Views (Home, Shop, Cart, ProductDetails, etc.)
│   ├── App.css            # Global stylesheet containing all custom layouts/animations
│   ├── App.tsx            # Main application router and shell
│   └── main.tsx           # React entry point
└── package.json           # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MercySpectures/ourmaaliFrontend.git
   cd ourmaaliFrontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and visit `http://localhost:5173` (or the port Vite outputs) to see the app running.

### Building for Production
To build the application for deployment:
```bash
npm run build
```
This generates a highly optimized static output in the `dist/` directory. You can preview the production build locally using `npm run preview`.

---
*Crafted locally in Indore. 100% Organic & Safe for Kids and Pets.*
