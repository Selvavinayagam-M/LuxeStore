import React from 'react';

const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">About LuxeStore</h1>
                <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
                    Redefining elegance for the modern lifestyle.
                </p>
            </div>

            <div className="mt-16">
                <div className="prose prose-indigo prose-lg text-gray-500 mx-auto">
                    <p>
                        Welcome to LuxeStore, your premier destination for high-quality fashion and accessories.
                        Established in 2024, our mission has been to provide our customers with a curated selection of
                        products that blend style, comfort, and durability.
                    </p>
                    <p>
                        We believe that great style shouldn't come at the expense of our planet. That's why we partners with ethical manufacturers
                        and use sustainable materials whenever possible. Whether you're looking for the perfect outfit for a night out,
                        or comfortable essentials for lounging at home, we have something for everyone.
                    </p>
                    <h3>Our Values</h3>
                    <ul>
                        <li>Quality: We never compromise on the quality of our products.</li>
                        <li>Sustainability: We are committed to reducing our environmental footprint.</li>
                        <li>Customer Satisfaction: Your happiness is our top priority.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default About;
