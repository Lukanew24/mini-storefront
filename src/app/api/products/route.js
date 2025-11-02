export async function GET() {
  const products = [
    // Meats
    { id: 'p1', name: 'Bulgogi Beef', price: 18, category: 'Meats', stock: 10 },
    { id: 'p2', name: 'Pork Belly (Samgyeopsal)', price: 16, category: 'Meats', stock: 8 },
    { id: 'p3', name: 'Marinated Short Ribs (Galbi)', price: 22, category: 'Meats', stock: 6 },
    { id: 'p4', name: 'Spicy Chicken (Dakgalbi)', price: 15, category: 'Meats', stock: 7 },

    // Sides
    { id: 'p5', name: 'Kimchi', price: 5, category: 'Sides', stock: 12 },
    { id: 'p6', name: 'Steamed Rice Bowl', price: 3, category: 'Sides', stock: 20 },
    { id: 'p7', name: 'Japchae Noodles', price: 9, category: 'Sides', stock: 10 },
    { id: 'p8', name: 'Soy Garlic Potatoes', price: 6, category: 'Sides', stock: 8 },

    // Drinks
    { id: 'p9',  name: 'Soju (Green Grape)', price: 12, category: 'Drinks', stock: 15 },
    { id: 'p10', name: 'Korean Beer (Cass)', price: 7, category: 'Drinks', stock: 18 },
    { id: 'p11', name: 'Milk Soda (Milkis)', price: 4, category: 'Drinks', stock: 10 },
    { id: 'p12', name: 'Barley Tea (Boricha)', price: 2, category: 'Drinks', stock: 25 }
  ];

  return Response.json(products);
}