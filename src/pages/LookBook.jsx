import React from 'react';

const LookBook = () => {
    const looks = [
        {
            id: 1,
            title: "Summer Breeze",
            image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Light and airy styles for the warm days."
        },
        {
            id: 2,
            title: "Urban Explorer",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "City chic for the modern adventurer."
        },
        {
            id: 3,
            title: "Evening Elegance",
            image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Sophisticated looks for special occasions."
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900">Look Book 2025</h1>
                <p className="mt-4 text-xl text-gray-500">Discover our latest collection in action.</p>
            </div>

            <div className="space-y-24">
                {looks.map((look, index) => (
                    <div key={look.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="flex-1 w-full">
                            <img
                                src={look.image}
                                alt={look.title}
                                className="w-full h-96 object-cover rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                            />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{look.title}</h2>
                            <p className="text-lg text-gray-600 mb-6">{look.description}</p>
                            <button className="px-8 py-3 border border-gray-900 text-gray-900 font-medium rounded hover:bg-gray-900 hover:text-white transition-colors duration-300">
                                Shop Style
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LookBook;
