
import React, { useState } from "react";
import "../css/Product.css";

const products = [
    {
        id: 1, name: "HP Victus Gaming Laptop", category: "Laptops", price: "₹85,000", image: "/photos/gaming-laptop.jpg", badgeType: "new", rating: 5,
        reviews: 95,
        features: ["4GB RTX 3050 GPU", "15.6-inch (39.6 cm)", "144Hz"]
    },
    {
        id: 2, name: "Alienware Tenkeyless Gaming Keyboard - AW420K", category: "Accessories", price: "₹9,999", image: "/photos/mechanical-keyboard.jpg", badgeType: "bestseller", rating: 4,
        reviews: 95,
        features: ["Programmable", "CHERRY MX Red", "AlienFX RGB / 16.8 million colours"]
    },
    {
        id: 3, name: "Redragon M810 Pro Wireless Gaming Mouse", category: "Accessories", price: "₹1,789", image: "/photos/mouse.jpg", badgeType: "premium", rating: 4,
        reviews: 95,
        features: ["8 Macro Buttons", " 45-Hour Durable Power Capacity", "RGB Backlit"]
    },
    {
        id: 4, name: "Samsung 27'' (68.5cm) Odyssey G5 Fast IPS 2K Gaming Monitor", category: "Monitors", price: "₹35,498", image: "/photos/monitor.jpg", badgeType: "popular", rating: 5,
        reviews: 95,
        features: ["QHD 2560 x 1440", "HDR 400", "Ports-DP,HDMI,Headphone"]
    },
    {
        id: 5, name: "Gaming PC G2", category: "Desktops", price: "₹89,999", image: "/photos/gamingpc.jpg", rating: 4,
        reviews: 95,
        features: ["Intel Core i5 14400F", "16GB DDR5 RAM ", "Wi-fi 6E & Bluetooth 5.3"]
    },
    {
        id: 6, name: "Logitech G 733 Lightspeed Over Ear Wireless Gaming Headset with Suspension Headband", category: "Accessories", price: "₹14,499", image: "/photos/headset.jpg", rating: 5,
        reviews: 95,
        features: ["LIGHTSYNC RGB", "PRO-G Audio Drivers - Black"]
    },
    {
        id: 7, name: "Lenovo IdeaPad Slim 3", category: "Laptops", price: "₹58,985", image: "/photos/laptop1.jpg",badgeType: "premium", rating: 4.5,
        reviews: 95,
        features: ["13th Gen Intel Core i5", "24GB RAM/1TB SSD", "83K100PLIN"]
    },
    {
        id: 8, name: "Apple Magic Mouse", category: "Accessories", price: "₹11,119", image: "/photos/acce4.jpg", badgeType: "New", rating: 4.5,
        reviews: 95,
        features: ["Magic Mouse is wireless", "rechargeable"]
    },
      {
        id: 9, name: "Acer Aspire C24 60.5 cm (23.8'') Full HD IPS Display All in One (AIO) Desktop", category: "Desktops", price: "₹79,990", image: "/photos/desktop1.jpg", rating: 4,
        reviews: 95,
        features: ["Intel Core i5-12450H Processor", "Win11 Home/16 GB/512 GB SSD", " Full HD Webcam"]
    },
     {
        id: 10, name: "ASUS ROG Strix G16", category: "Laptops", price: "₹1,89,990.", image: "/photos/laptop2.jpg", rating: 4.5,
        reviews: 95,
        features: ["90WHrs", "RTX 5060-8GB/115W TGP/16GB/1TB ", "2.5K QHD+/240Hz"]
    },
    {
        id: 11, name: "BenQ MA320U 32 Inches 4K 3840X2160 Monitor", category: "Monitors", price: "₹65,900", image: "/photos/monitor2.jpg", badgeType: "popular", rating: 5,
        reviews: 95,
        features: ["Height & Tilt Adjustable Stand", "P3 Color Gamut", "Dual USB-C,90W Power Delivery"]
    },
     {
        id: 12, name: "Samsung Galaxy Book4 Intel Core Thin Light Laptop", category: "Laptops", price: "₹78,990.", image: "/photos/laptop3.webp", rating: 4.4,
        reviews: 95,
        features: ["13th Gen Intel Core i5", "24GB RAM/1TB SSD", "83K100PLIN"]
    },
     {
        id: 13, name: "HP All-in-One Desktop 24 PC", category: "Desktops", price: "₹65,800", image: "/photos/desktop2.jpg", rating: 4,
        reviews: 95,
        features: ["16 GB LPDDR5, 512GB SSD", "60.5 cm (23.8''), Dual 2W Speakers", " 5.27 kg, 24-cr0025in"]
    },
       {
        id: 14, name: "ACASIS 40Gbps M.2 NVMe SSD Enclosure With Cooling Fan ", category: "Accessories", price: "₹24,999", image: "/photos/acce5.jpg", badgeType: "New", rating: 4.5,
        reviews: 95,
        features: ["Compatible Thunderbolt 4/3/USB 4.0", "Software RAID - 2 USB-C 40Gbps"]
    },
    {
        id: 15, name: "LG 43'' Ultrafine™ Smart Monitor ", category: "Monitors", price: "₹67,000", image: "/photos/monitor3.jpg", badgeType: "popular", rating: 5,
        reviews: 95,
        features: ["UHD 4K IPS (3840 * 2160), HDR 10", "webOS, AirPlay 2", "USB Type-C (65W PD), Speakers 10WX2"]
    },
     {
        id: 16, name: "DELL 14 (2025)", category: "Laptops", price: "₹33,511.", image: "/photos/laptop4.jpg", rating: 4.9,
        reviews: 95,
        features: ["16 GB/512 GB SSD", "Intel UHD Graphics/Windows 11 Pro ", "1 Year ADP Warranty"]
    },
    {
        id: 17, name: "Lenovo IdeaCentre AIO Intel Core i7 13620H 27'' QHD IPS 3-Side Edgeless All-in-One Desktop", category: "Desktops", price: "₹1,12,390", image: "/photos/desktop3.jpg", rating: 4,
        reviews: 95,
        features: ["32GB/1TB SSD", "Win11/Office 21/5.0MP+IR Camera", "3Wx2 Harman Speakers"]
    },
     {
        id: 18, name: "Redragon GS520 Anvil RGB Desktop Speakers ", category: "Accessories", price: "₹2,490", image: "/photos/acce6.jpg", badgeType: "New", rating: 4.5,
        reviews: 95,
        features: ["USB Powered w/ 3.5mm Cable", "2.0 Channel PC Computer Stereo Speaker "]
    },
     {
        id: 19, name: "Logitech Brio 100 Full HD Webcam", category: "Accessories", 
        price: "₹3,899", image: "/photos/acce7.jpg", badgeType: "New", rating: 4.5,
        reviews: 95,
        features: ["Auto-Light Balance"," Built-in Mic" ,"Privacy Shutter, USB-A"]
    },

    
    
   
];

export default function Products() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", "Laptops", "Desktops", "Monitors", "Accessories"];

    const filteredProducts = products.filter(
        (p) => selectedCategory === "All" || p.category === selectedCategory
    );

    return (

        <div className="Product-page1">
            <section className="product-section1">
                <h2 className="product-title1">
                    Products
                </h2>
                <p className="product-text1">
                    Discover our complete collection of premium gaming hardware, from custom PCs to cutting-edge peripherals
                </p>
            </section>
            <section className="products-page1">
                <div className="products-container1">
                    <div className="products-layout">

                        {/* <aside className="products-sidebar">
                            <h2>Categories</h2>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`category-btn1 ${selectedCategory === cat ? "active" : ""}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </aside> */}
                        <div className="products-top-categories">
                               <h2>Categories</h2>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`category-btn1 ${selectedCategory === cat ? "active" : ""}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Product Grid */}
                        <main className="product-grid1">
                            {filteredProducts.length === 0 ? (
                                <p className="no-results1">No products found.</p>
                            ) : (
                                filteredProducts.map((product) => (
                                    <div key={product.id} className="product-card1">
                                        {product.badgeType && (
                                            <span className={`product-badge1 ${product.badgeType}`}>
                                                {product.badgeType.toUpperCase()}
                                            </span>
                                        )}
                                        <img src={product.image} alt={product.name} />
                                        <h3>{product.name}</h3>
                                        <div className="features">
                                            {product.features.map((f, i) => (
                                                <span key={i} className="feature">
                                                    {f}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="rating">
                                            {"★".repeat(Math.floor(product.rating))}
                                            {"☆".repeat(5 - Math.floor(product.rating))}
                                            <span> ({product.rating})</span>
                                        </div>
                                        {/* <p className="category1">{product.category}</p> */}
                                        <p className="price1">{product.price}</p>
                                    </div>
                                ))
                            )}
                        </main>
                    </div>
                </div>
            </section>


        </div>

    );
}
