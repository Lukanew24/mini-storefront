# Mini-Storefront — Korean BBQ Edition

A small React and Next.js storefront built with the App Router and Tailwind CSS.  
Shoppers can browse menu items, filter by category or price, add items to a cart, and view live stock updates.

---

## Setup Instructions

1. Clone or download this repository:
   git clone <https://github.com/Lukanew24/mini-storefront>
   cd mini-storefront
Install dependencies:
npm install

Run the app:
npm run dev

Open http://localhost:3000 in your browser.

Project Structure
src/
 ├── app/
 │   ├── api/
 │   │   └── products/route.js
 │   ├── components/
 │   │   ├── Catalog.jsx
 │   │   ├── ProductList.jsx
 │   │   ├── ProductCard.jsx
 │   │   ├── CategoryFilter.jsx
 │   │   ├── PriceFilter.jsx
 │   │   ├── CartSummary.jsx
 │   │   └── StatusMessage.jsx
 │   └── page.jsx

Features Checklist
Setup and Structure	App Router, Tailwind CSS, ESLint enabled	Yes
Components and JSX	Reusable functional components	Yes
Lists and Keys	Product list uses .map() and key={id}	Yes
Props and Callbacks	Parent and child data flow	Yes
State Management	useState with immutable updates	Yes
Controlled Inputs	Category and Price filters	Yes
Conditional Rendering	Loading, Error, and Empty states	Yes
Effects and Cleanup	Fetch API and stock interval cleanup	Yes
Lifting State	Shared cart and filter state in Catalog.jsx	Yes
Styling	Tailwind UI with sand and dark brown theme	Yes
API Route	/api/products returns JSON data	Yes

Theme Colors
Sand Brown: #d8bfa3
Dark Brown: #3e2f23

Technologies
Next.js (App Router)
React (JSX only, no TypeScript)
Tailwind CSS (v4)
Node and npm