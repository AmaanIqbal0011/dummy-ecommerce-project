import connectDb from "@/lib/db";

import product from "@/models/product";

export async function GET() {
    await connectDb()
    const products = await product.find()
    await product.deleteMany()

    await product.insertMany([
    {"title" : "Wireless Noise-Canceling Headphones", "description" : "Premium over-ear headphones with active noise cancellation and 30-hour battery life.", "price" : 299, "category" : "Electronics", "image" : "https://picsum.photos/id/10/500/300"},
    {"title" : "Mechanical Gaming Keyboard", "description" : "RGB backlit mechanical keyboard with tactile blue switches and aluminum frame.", "price" : 89, "category" : "Electronics", "image" : "https://picsum.photos/id/11/500/300"},
    {"title" : "4K Ultra HD Smart TV", "description" : "55-inch LED smart television with HDR10 support and built-in streaming apps.", "price" : 449, "category" : "Electronics", "image" : "https://picsum.photos/id/12/500/300"}, 
    {"title" : "Ergonomic Wireless Mouse", "description" : "High-precision vertical mouse designed to reduce wrist strain during long hours.", "price" : 59, "category" : "Electronics", "image" : "https://picsum.photos/id/13/500/300"},
    {"title" : "Portable Bluetooth Speaker", "description" : "Waterproof outdoor speaker with deep bass and 12-hour continuous playtime.", "price" : 45, "category" : "Electronics", "image" : "https://picsum.photos/id/14/500/300"},
    {"title" : "Smart Fitness Watch", "description" : "Fitness tracker with heart rate monitor, sleep tracking, and built-in GPS.", "price" : 199, "category" : "Electronics", "image" : "https://picsum.photos/id/15/500/300"},
    {"title" : "1080p Streamer Webcam", "description" : "Full HD webcam with dual microphones and automatic light correction for streaming.", "price" : 69, "category" : "Electronics", "image" : "https://picsum.photos/id/16/500/300"},
    {"title" : "Dual-Band Wi-Fi 6 Router", "description" : "High-speed wireless router optimized for gaming, 4K streaming, and smart homes.", "price" : 129, "category" : "Electronics", "image" : "https://picsum.photos/id/17/500/300"},
    {"title" : "External 2TB SSD", "description" : "Ultra-fast portable solid-state drive with USB-C connectivity for quick data transfers.", "price" : 159, "category" : "Electronics", "image" : "https://picsum.photos/id/18/500/300"},
    {"title" : "Noise-Isolating Gaming Headset", "description" : "Wired gaming headset with 7.1 surround sound and a detachable microphone.", "price" : 79, "category" : "Electronics", "image" : "https://picsum.photos/id/19/500/300"},
    {"title" : "USB-C Multi-Port Hub", "description" : "8-in-1 aluminum adapter with HDMI, USB 3.0 ports, and SD card readers.", "price" : 39, "category" : "Electronics", "image" : "https://picsum.photos/id/20/500/300"},
    {"title" : "10-Inch Tablet Display", "description" : "High-definition touchscreen tablet with octa-core processor and 64GB storage.", "price" : 179, "category" : "Electronics", "image" : "https://picsum.photos/id/21/500/300"}
])

    return Response.json({message : "Database seeded successfully"})
}