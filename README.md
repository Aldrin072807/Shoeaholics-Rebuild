# Shoeaholics Website Rehaul (SPA React Application)

## Client Reference
* **Client Name:** Shoeaholics (Operated by Kurt Geiger Ltd.)[cite: 8]
* **Current Live Website URL:** https://www.shoeaholics.com/[cite: 1, 5, 6]

---

## Background of the Business
Shoeaholics is the official online outlet destination operated by British luxury footwear and accessories retailer **Kurt Geiger**[cite: 8]. Based in London, the platform specializes in offering end-of-season and exclusive outlet collections from designer labels including **Kurt Geiger London**, **Carvela**, **KG Kurt Geiger**, and **Miss KG** at discounts of up to 70% off retail prices[cite: 4, 5, 6].

---

## Reasons Why the Current Website Needs Improvement
1. **Cluttered Promotional Banners & Visual Hierarchy:** The current homepage stacks multiple competing high-contrast green and black Cyber Week banners (`UP TO 70% OFF` + `EXTRA 25% OFF`), causing visual fatigue and burying core brand storytelling[cite: 4, 5, 6].
2. **Lack of Brand Identity & Team Information on Landing:** New visitors immediately encounter aggressive discount grids without an informative overview of who Shoeaholics is, its relationship with Kurt Geiger, or the leadership behind the brand[cite: 2, 4, 5, 6].
3. **Full-Page Reloads & Sluggish Filtering:** Navigating between categories (`Women`, `Bags`, `Shoes`, `Boots`, `Clearance`) triggers traditional page reloads rather than seamless Single Page Application (SPA) transitions[cite: 2, 4].
4. **Mobile Responsiveness Friction:** Dense multi-column product carousels and tiny footer typography make mobile browsing and promo code entry cumbersome on smaller screens[cite: 2, 5, 6, 8].

---

## Application Routes & Screen Descriptions
This application is built as a **Single Page Application (SPA)** using `react-router-dom` so all route transitions occur without reloading the browser:

* **`/` (Landing Page - `Home.jsx`):** Features the Cyber Week hero banner, an informative "Who We Are & What We Do" brand overview, key outlet metrics, trending picks, daily deals, holiday gifting tiers (`Under £40`, `Under £60`, `Under £80`), and the executive leadership team section[cite: 2, 4, 5, 6, 7].
* **`/shop` (Product Catalog - `Shop.jsx`):** Interactive catalog allowing shoppers to filter products dynamically by category (`All`, `Shoes`, `Bags`, `Boots`) and search by designer brand or product name in real time[cite: 4, 5, 6].
* **`/about` (About & Leadership - `About.jsx`):** Dedicated brand story screen detailing Shoeaholics' history under Kurt Geiger, customer promises, and leadership profiles[cite: 2, 8].
* **`/bag` (Shopping Bag & Checkout - `Bag.jsx`):** Interactive cart management screen displaying added items, live subtotal calculations, working `CYBER25` promo code discount logic (25% off), free shipping threshold detection (£70+), and order confirmation[cite: 4, 8].

---

## Installation & Setup Guide (Windows & macOS)

### 1. Prerequisites (Install First If Needed)
Before running this project, make sure the following tools are installed on your computer:
1. **Node.js (v18.0.0 or higher) & npm:**
   * Download the **LTS (Long Term Support)** installer from [https://nodejs.org/](https://nodejs.org/).
   * Run the installer with default settings (this automatically installs both `node` and `npm`).
   * Verify installation by opening a terminal and running:
     ```bash
     node -v
     npm -v
     ```
2. **Git:**
   * Download from [https://git-scm.com/downloads](https://git-scm.com/downloads) (or install via Xcode Command Line Tools on macOS with `xcode-select --install`).

---

### 2. Step-by-Step Instructions for Windows (PowerShell or Command Prompt)

1. **Open Terminal:**
   Press `Win + R`, type `powershell` (or `cmd`), and press **Enter** (or open the integrated terminal in VS Code using `Ctrl + ~`).

2. **Clone the Repository:**
   ```powershell
   git clone [https://github.com/Aldrin072807/Shoeaholics-Rebuild.git](https://github.com/Aldrin072807/Shoeaholics-Rebuild.git)