import React from 'react';

const UserProfile = () => {

    const user = {
        name: "Selvavinayagam",
        email: "selvavinayagamofficial@gmail.com",
        memberSince: "January 2024",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl mx-auto bg-white shadow rounded-lg overflow-hidden">
                <div className="bg-indigo-600 h-32"></div>
                <div className="px-6 pb-6">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">

                        <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-indigo-600 flex items-center justify-center">
                            <span className="text-4xl font-bold text-white">{user.name.charAt(0)}</span>
                        </div>
                        <button className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Edit Profile
                        </button>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                        <p className="text-gray-500">{user.email}</p>
                        <p className="text-sm text-gray-400 mt-1">Member since {user.memberSince}</p>
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Account Overview</h2>
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Recent Orders</dt>
                                <dd className="mt-1 text-sm text-gray-900">3 Orders</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Saved Addresses</dt>
                                <dd className="mt-1 text-sm text-gray-900">1 Address</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Payment Methods</dt>
                                <dd className="mt-1 text-sm text-gray-900">Visa ending in 4242</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="border-t border-gray-200 pt-6 mt-6">
                        <h2 className="text-lg font-medium text-gray-900 mb-4">Wishlist & Favorites</h2>
                        <p className="text-gray-500">You haven't saved any items yet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
