import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Show({ listing }) {
    const { t } = useTranslation();
    const [locationStatus, setLocationStatus] = useState("");

    if (!listing) {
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
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300 shadow-sm">
                            <h3 className="mt-2 text-sm font-semibold text-gray-900">
                                {t("no_listings_found", "No listing found")}
                            </h3>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    const categoryName = listing.category?.name;
    const categoryLabel = (category) =>
        category ? category.charAt(0).toUpperCase() + category.slice(1) : "";
    const typeLabel =
        categoryName === "hotel"
            ? t("hotel", "Hotel")
            : categoryLabel(categoryName);
    const priceSuffix =
        categoryName === "hotel"
            ? t("per_night", "/ night")
            : t("per_month", "/ month");
    const destination = [listing.address, listing.city]
        .filter(Boolean)
        .join(", ");
    const shareText = [
        `Hi, I am interested in ${listing.title}.`,
        `Price: Rs. ${parseFloat(listing.price).toLocaleString()} ${priceSuffix}`,
        destination ? `Address: ${destination}` : "",
    ]
        .filter(Boolean)
        .join("\n");

    const openWhatsApp = () => {
        const phone = (listing.phone ?? "").replace(/\D/g, "");

        if (!phone) {
            setLocationStatus("Phone number is not available for this listing.");
            return;
        }

        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(shareText)}`,
            "_blank",
        );
    };

    const openDirections = () => {
        if (!destination) {
            setLocationStatus("Address is not available for this listing.");
            return;
        }

        const encodedDestination = encodeURIComponent(destination);

        if (!navigator.geolocation) {
            window.open(
                `https://www.google.com/maps/search/?api=1&query=${encodedDestination}`,
                "_blank",
            );
            return;
        }

        setLocationStatus("Getting your current location...");

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const origin = `${position.coords.latitude},${position.coords.longitude}`;
                const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodedDestination}`;

                setLocationStatus("");
                window.open(mapsUrl, "_blank");
            },
            () => {
                setLocationStatus(
                    "Location permission was not allowed. Opening the address in Maps.",
                );
                window.open(
                    `https://www.google.com/maps/search/?api=1&query=${encodedDestination}`,
                    "_blank",
                );
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000,
            },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    {listing.title}
                </h2>
            }
        >
            <Head title={listing.title} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="relative h-72 sm:h-96">
                            <img
                                src={
                                    listing.image ||
                                    `https://source.unsplash.com/random/1200x800/?${categoryName === "hotel" ? "hotel,room" : "bedroom,apartment"}`
                                }
                                alt={listing.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 right-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                        categoryName === "hotel"
                                            ? "bg-blue-100 text-blue-800"
                                            : "bg-emerald-100 text-emerald-800"
                                    }`}
                                >
                                    {typeLabel}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {listing.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500 flex items-center">
                                        <svg
                                            className="w-4 h-4 mr-2 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                        {listing.city}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-gray-50 border border-gray-100 px-5 py-4">
                                    <div className="text-2xl font-bold text-indigo-600">
                                        ₹
                                        {parseFloat(
                                            listing.price,
                                        ).toLocaleString()}
                                    </div>
                                    <div className="text-gray-500 text-sm mt-1">
                                        {priceSuffix}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6">
                                <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                    {t("view_details", "Details")}
                                </h4>
                                <p className="mt-3 text-gray-700 whitespace-pre-line">
                                    {listing.description}
                                </p>

                                {listing.address && (
                                    <div className="mt-6">
                                        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                            Address
                                        </h4>
                                        <p className="mt-2 text-gray-700">
                                            {listing.address}
                                        </p>
                                        {listing.phone && (
                                            <p className="mt-2 text-gray-700">
                                                Phone: {listing.phone}
                                            </p>
                                        )}
                                        <button
                                            type="button"
                                            onClick={openDirections}
                                            className="mt-4 inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                                        >
                                            Get Location
                                        </button>
                                        <button
                                            type="button"
                                            onClick={openWhatsApp}
                                            className="ml-3 mt-4 inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
                                        >
                                            WhatsApp
                                        </button>
                                        {locationStatus && (
                                            <p className="mt-2 text-sm text-gray-500">
                                                {locationStatus}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
