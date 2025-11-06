import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { fetchAds } from "../utils/api";

const products = [
  {
    name: "Garam Masala",
    description: "Authentic homemade spice mix",
    price: 120,
    image: "/images/garam-masala.png",
  },
  {
    name: "Haldi Powder",
    description: "Pure turmeric powder sourced from Kerala",
    price: 80,
    image: "/images/haldi.png",
  },
  {
    name: "Lal Mirch",
    description: "Spicy red chilli powder for perfect tadka",
    price: 95,
    image: "/images/lal-mirch.png",
  },
];

const Home = () => {
  const [ads, setAds] = useState([]);

  useEffect(() => {
    const getAds = async () => {
      const data = await fetchAds();
      if (data) setAds(data);
    };
    getAds();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-orange-50">
      <Navbar />
      <main className="flex-grow px-4 py-6">
        <h1 className="text-3xl font-bold text-center text-orange-800 mb-8">
          Welcome to Masala Mitra
        </h1>

        {/* Products section */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mb-10">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>

        {/* Ads section */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-orange-700 mb-4">
            🔥 Active Ads from Backend
          </h2>
          {ads.length > 0 ? (
            <ul>
              {ads.map((ad, i) => (
                <li key={i}>{ad.title || JSON.stringify(ad)}</li>
              ))}
            </ul>
          ) : (
            <p>Loading ads...</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
