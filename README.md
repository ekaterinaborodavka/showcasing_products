# Product Carousel with Shopping Cart

Shopping cart using **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

---

## Demo

You can view the live demo here: [https://your-vercel-deployment-link.vercel.app](https://your-vercel-deployment-link.vercel.app)

---

## Features

### Part 1: Responsive Layout

- A single page displaying a **product carousel**.
- Each product has:
  - **Title**
  - **Brief description**
  - **Image**
  - **Price**
- Responsive design:
  - **Desktop (≥1024px):** 3 products per row  
  - **Tablet (≥768px):** 2 products per row  
  - **Mobile (<768px):** 1 product per row  

### Part 2: Shopping Cart

- Users can **add products to the cart** from the carousel.
- Cart displays:
  - Product name
  - Quantity
  - Price (with **10% discount** if quantity of a single product > 5)
- Total price calculation considers discounts.
- Cart is displayed as a **modal window** for better usability.

---

## Tech Stack

- **React** (with Functional Components)
- **TypeScript**
- **Tailwind CSS** for styling
- **Vite** as a build tool
- Optional: **React Context API** for managing cart state

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ekaterinaborodavka/showcasing_products.git

Install dependencies:
npm install

Run the development server:
npm run dev

Open http://localhost:3000
to view in browser.