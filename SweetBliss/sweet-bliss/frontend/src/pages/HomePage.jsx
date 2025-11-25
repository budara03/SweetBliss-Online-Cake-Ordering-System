import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero1 from '../assets/cakeImage (1).png';
import hero2 from '../assets/cakeImage (2).png';
import hero3 from '../assets/cakeImage (4).png';
import hero4 from '../assets/cakeImage (5).png';
import hero5 from '../assets/cakeImage (6).png';
import hero6 from '../assets/cakeImage (7).png';
import hero7 from '../assets/cakeImage (8).png';

const HomePage = () => {
    const navigate = useNavigate();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

    const heroImages = [
        hero1,
        hero2,
        hero3,
        hero4,
        hero5,
        hero6,
        hero7
    ];

    const hotPicks = [
        {
            id: 1,
            name: 'Party Balloon Set',
            price: 29.99,
            image: '/path-to-balloon-1.jpg'
        },
        // Add more hot picks...
    ];

    const testimonials = [
        {
            id: 1,
            name: 'John Doe',
            comment: 'Amazing cakes! The best I\'ve ever had.',
            rating: 5
        },
        // Add more testimonials...
    ];

    // Image carousel auto-rotation
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            
            <main className="flex-grow pt-24"> {/* Adjusted for fixed header */}
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-8 py-12 flex items-center">
                    <div className="w-1/2 pr-12">
                        <h1 className="text-5xl font-bold text-gray-800 mb-6">
                            Create Your Perfect Cake
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            <span>Welcome to Sweet Bliss : Crafted with Love, Designed for Moments That Matter.</span>
                            At Sweet Bliss, we don’t just bake cakes, we bring your sweetest dreams to life.

                        </p>
                        <button 
                            onClick={() => navigate('/ordercake')}
                            className="bg-pink-600 text-white px-8 py-3 rounded-lg 
                                     hover:bg-pink-700 transition-colors shadow-lg"
                        >
                            Create Your Cake
                        </button>
                    </div>
                    <div className="w-1/2 relative h-[500px]">
                        {heroImages.map((img, index) => (
                            <motion.img
                                key={index}
                                src={img}
                                alt={`Cake ${index + 1}`}
                                className="absolute top-0 left-0 w-full h-full object-contain rounded-lg"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                                transition={{ duration: 0.5 }}
                            />
                        ))}
                    </div>
                </section>

                {/* Hot Picks Section */}
                <section className="max-w-7xl mx-auto px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">Hot Picks</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {hotPicks.map((item) => (
                            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                                <img 
                                    src={item.image} 
                                    alt={item.name}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                                    <p className="text-gray-600">${item.price}</p>
                                    <button className="mt-4 w-full bg-pink-600 text-white py-2 rounded">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bento Grid Gallery */}
                <section className="max-w-7xl mx-auto px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Creations</h2>
                    <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px]">
                        <div className="col-span-2 row-span-2 bg-gray-200 rounded-lg overflow-hidden">
                            <img src="/path-to-cake-1.jpg" alt="Cake 1" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-gray-200 rounded-lg overflow-hidden">
                            <img src="/path-to-cake-2.jpg" alt="Cake 2" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-gray-200 rounded-lg overflow-hidden">
                            <img src="/path-to-cake-3.jpg" alt="Cake 3" className="w-full h-full object-cover" />
                        </div>
                        <div className="col-span-2 bg-gray-200 rounded-lg overflow-hidden">
                            <img src="/path-to-cake-4.jpg" alt="Cake 4" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section className="max-w-7xl mx-auto px-8 py-12">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">What Our Customers Say</h2>
                    <div className="flex space-x-8">
                        {testimonials.slice(currentTestimonialIndex, currentTestimonialIndex + 3).map((testimonial) => (
                            <div 
                                key={testimonial.id}
                                className="bg-white rounded-lg shadow-lg p-6 flex-1"
                            >
                                <p className="text-gray-600 mb-4">{testimonial.comment}</p>
                                <p className="font-semibold">{testimonial.name}</p>
                                <div className="flex text-yellow-400 mt-2">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <span key={i}>★</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default HomePage;
