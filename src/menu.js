export async function getMenu() {
    console.log("Fetching menu items...");
    return [
        { name: "Paneer Roll", price: 120, category: "Rolls", veg: true },
        { name: "Chicken Roll", price: 150, category: "Rolls", veg: false },
        { name: "Veg Biryani", price: 180, category: "Main Course", veg: true },
        { name: "Chicken Biryani", price: 240, category: "Main Course", veg: false },
        { name: "Butter Paneer Masala", price: 220, category: "Main Course", veg: true },
        { name: "Butter Naan", price: 40, category: "Breads", veg: true },
        { name: "Masala Chai", price: 30, category: "Beverages", veg: true },
        { name: "Gulab Jamun (2 pcs)", price: 60, category: "Desserts", veg: true },
    ]
}
