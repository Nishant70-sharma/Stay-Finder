import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

// route helper is available globally (ziggy) in this project

export default function Dashboard({ listings }) {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const categories = Array.from(
        new Set(
            (listings || [])
                .map((listing) => listing.category?.name)
                .filter(Boolean),
        ),
    );
    const categoryLabel = (category) =>
        category ? category.charAt(0).toUpperCase() + category.slice(1) : "";
    const priceSuffix = (listing) =>
        listing.category?.name === "hotel"
            ? t("per_night", "/ night")
            : t("per_month", "/ month");

    const filteredListings =
        listings?.filter((listing) => {
            const matchesSearch =
                listing.title
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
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
        }) || [];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    {t("dashboard")}
                </h2>
            }
        >
            <Head title={t("dashboard")} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 whitespace-normal">
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">
                                    {t(
                                        "find_perfect_stay",
                                        "Find Your Perfect Stay",
                                    )}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {t(
                                        "explore_top_rated",
                                        "Explore our top-rated PGs and Hotels",
                                    )}
                                </p>
                            </div>

                            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <svg
                                            className="h-4 w-4"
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
                                        className="block w-full sm:w-64 pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                                        placeholder={t(
                                            "search_placeholder",
                                            "Search city or name...",
                                        )}
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />
                                </div>
                                <select
                                    className="block w-full sm:w-40 py-2 px-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 bg-white"
                                    value={filterType}
                                    onChange={(e) =>
                                        setFilterType(e.target.value)
                                    }
                                >
                                    <option value="all">
                                        {t("all_types", "All Types")}
                                    </option>
                                    {categories.map((category) => (
                                        <option
                                            key={category}
                                            value={category}
                                        >
                                            {categoryLabel(category)}
                                        </option>
                                    ))}
                                </select>

                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min="0"
                                        className="block w-full py-2 px-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 bg-white"
                                        placeholder="Min Price"
                                        value={minPrice}
                                        onChange={(e) =>
                                            setMinPrice(e.target.value)
                                        }
                                    />
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        min="0"
                                        className="block w-full py-2 px-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 bg-white"
                                        placeholder="Max Price"
                                        value={maxPrice}
                                        onChange={(e) =>
                                            setMaxPrice(e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {filteredListings.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredListings.map((listing) => (
                                <div
                                    key={listing.id}
                                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={
                                                listing.image ||
                                                `https://source.unsplash.com/random/800x600/?${listing.category?.name === "hotel" ? "hotel,room" : "bedroom,apartment"}`
                                            }
                                            alt={listing.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-3 right-3">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${listing.category?.name === "hotel" ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"}`}
                                            >
                                                {listing.category?.name ===
                                                "hotel"
                                                    ? t("hotel", "Hotel")
                                                    : categoryLabel(
                                                          listing.category
                                                              ?.name,
                                                      )}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className="text-lg font-bold text-gray-900 line-clamp-1">
                                                {listing.title}
                                            </h3>
                                        </div>
                                        <p className="text-xs text-gray-500 flex items-center mb-3">
                                            <svg
                                                className="w-3.5 h-3.5 mr-1 text-gray-400"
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
                                        <p className="text-gray-600 line-clamp-2 text-sm mb-4 flex-1">
                                            {listing.description}
                                        </p>
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-auto">
                                            <div>
                                                <span className="text-xl font-bold text-indigo-600">
                                                    ₹
                                                    {parseFloat(
                                                        listing.price,
                                                    ).toLocaleString()}
                                                </span>
                                                <span className="text-gray-500 text-xs ml-1">
                                                    {priceSuffix(listing)}
                                                </span>
                                            </div>
                                            <Link
                                                href={route(
                                                    "listings.show",
                                                    listing.id,
                                                )}
                                                className="text-sm bg-indigo-50 text-indigo-700 font-semibold py-1.5 px-3 rounded-lg hover:bg-indigo-100 transition-colors inline-flex items-center justify-center"
                                            >
                                                {t(
                                                    "view_details",
                                                    "View Details",
                                                )}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300 shadow-sm">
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
                                {t("no_listings_found", "No listings found")}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {t(
                                    "adjust_search_filter",
                                    "Try adjusting your search or filters.",
                                )}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
