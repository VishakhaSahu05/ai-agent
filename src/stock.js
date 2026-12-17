export async function getStock() {
    console.log("Fetching stock items...");
    return [
        { name: "Paneer Roll", quantity: 25, inStock: true },
        { name: "Chicken Roll", quantity: 10, inStock: true },
        { name: "Veg Biryani", quantity: 15, inStock: true },
        { name: "Chicken Biryani", quantity: 0, inStock: false },
        { name: "Butter Paneer Masala", quantity: 8, inStock: true },
        { name: "Butter Naan", quantity: 50, inStock: true },
        { name: "Masala Chai", quantity: 40, inStock: true },
        { name: "Gulab Jamun (2 pcs)", quantity: 0, inStock: false },
    ]
}
