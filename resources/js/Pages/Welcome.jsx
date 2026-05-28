import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Welcome({
    auth,
    laravelVersion,
    phpVersion,
    listings,
}) {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const categories = Array.from(
        new Set((listings || []).map((listing) => listing.category?.name).filter(Boolean)),
    );
    const categoryLabel = (category) =>
        category ? category.charAt(0).toUpperCase() + category.slice(1) : "";
    const priceSuffix = (listing) =>
        listing.category?.name === "hotel" ? t("per_night") : t("per_month");

    const filteredListings = (listings || []).filter((listing) => {
        const matchesSearch =
            listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            listing.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType =
            filterType === "all" || listing.category?.name === filterType;

        const price = parseFloat(listing.price);
        const min = minPrice === "" ? null : parseFloat(minPrice);
        const max = maxPrice === "" ? null : parseFloat(maxPrice);

        const matchesMin =
            min === null || (!Number.isNaN(price) && price >= min);
        const matchesMax =
            max === null || (!Number.isNaN(price) && price <= max);

        return matchesSearch && matchesType && matchesMin && matchesMax;
    });

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Hero Section */}
            <section className="relative bg-indigo-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                        alt="Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                </div>

                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
                        {t("find_perfect_stay")}
                    </h1>
                    <p className="max-w-xl text-xl text-indigo-100 mb-10">
                        {t("hero_subtitle")}
                    </p>

                    {/* Search Bar */}
                    <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-2 flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-grow">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </span>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-3 border-0 rounded-lg text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg"
                                placeholder={t("search_placeholder")}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <select
                            className="block w-full sm:w-48 py-3 px-4 border-0 rounded-lg text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg bg-white"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <option value="all">{t("all_types")}</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {categoryLabel(category)}
                                </option>
                            ))}
                        </select>

                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="number"
                                inputMode="decimal"
                                min="0"
                                className="block w-full py-3 px-3 border-0 rounded-lg text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg bg-white"
                                placeholder="Min Price"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <input
                                type="number"
                                inputMode="decimal"
                                min="0"
                                className="block w-full py-3 px-3 border-0 rounded-lg text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg bg-white"
                                placeholder="Max Price"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>

                        <button className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition">
                            {t("search")}
                        </button>
                    </div>
                </div>
            </section>

            {/* Listings Section */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                            {t("featured_accommodations")}
                        </h2>
                        <p className="text-gray-500 mt-2">
                            {t("explore_top_rated")}
                        </p>
                    </div>

                    {/* dashboard/create link handled by layout navbar */}
                </div>

                {filteredListings.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredListings.map((listing) => (
                            <div
                                key={listing.id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={
                                            listing.image ||
                                            `https://source.unsplash.com/random/800x600/?${listing.category?.name === "hotel" ? "hotel,room" : "bedroom,apartment"}`
                                        }
                                        alt={listing.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${listing.category?.name === "hotel" ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"}`}
                                        >
                                            {listing.category?.name === "hotel"
                                                ? t("hotel")
                                                : categoryLabel(
                                                      listing.category?.name,
                                                  )}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
                                            {listing.title}
                                        </h3>
                                    </div>

                                    <p className="text-sm text-gray-500 flex items-center mb-4">
                                        <svg
                                            className="w-4 h-4 mr-1 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            ></path>
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            ></path>
                                        </svg>
                                        {listing.city}
                                    </p>

                                    <p className="text-gray-600 line-clamp-2 text-sm mb-6">
                                        {listing.description}
                                    </p>

                                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                        <div>
                                            <span className="text-2xl font-bold text-indigo-600">
                                                ₹
                                                {parseFloat(
                                                    listing.price,
                                                ).toLocaleString()}
                                            </span>
                                            <span className="text-gray-500 text-sm">
                                                {priceSuffix(listing)}
                                            </span>
                                        </div>

                                        <Link
                                            href={route(
                                                "listings.show",
                                                listing.id,
                                            )}
                                            className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
                                        >
                                            {t("view_details")}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                        <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            ></path>
                        </svg>
                        <h3 className="mt-2 text-sm font-semibold text-gray-900">
                            {t("no_listings_found")}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {t("adjust_search_filter")}
                        </p>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <span className="text-2xl font-bold text-white mb-4 block">
                            StayFinder
                        </span>
                        <p className="text-sm text-gray-400">
                            {t("your_trusted_partner")}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">
                            {t("quick_links")}
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href={route("about")}
                                    className="hover:text-white transition"
                                >
                                    {t("about_us")}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={route("contact")}
                                    className="hover:text-white transition"
                                >
                                    {t("contact")}
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition"
                                >
                                    {t("terms_of_service")}
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition"
                                >
                                    {t("privacy_policy")}
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">
                            {t("tech_specs")}
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>Laravel v{laravelVersion}</li>
                            <li>PHP v{phpVersion}</li>
                            <li>React via Inertia.js</li>
                            <li>Tailwind CSS</li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}
