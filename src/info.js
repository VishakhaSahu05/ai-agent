export async function getRestaurantInfo() {
    console.log("Fetching restaurant info...");
    return {
        name: "Namaste Eats",
        cuisine: "North Indian, Rolls, Biryani",
        address: "123 Food Street, New Delhi",
        phone: "+91 98765 43210",
        openingHours: "11:00 AM – 11:00 PM",
        closedOn: "Open all 7 days",
        dineIn: true,
        takeaway: true,
        delivery: { available: true, radiusKm: 5, minOrder: 199 },
        paymentMethods: ["Cash", "UPI", "Card"],
    }
}
