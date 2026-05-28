import { Head, Link } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function About({ auth }) {
    const { t } = useTranslation();

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    {t("about")}
                </h2>
            }
        >
            <Head title={t("about_us")} />
            <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
                {/* Hero Section */}
                <section className="relative bg-indigo-900 text-white overflow-hidden py-20">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                            alt="About Us"
                            className="w-full h-full object-cover opacity-20"
                        />
                    </div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
                            {t("about_hero_title")}
                        </h1>
                        <p className="max-w-2xl text-xl text-indigo-100">
                            {t("about_hero_subtitle")}
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-6">
                                {t("our_mission")}
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">
                                {t("about_mission_text")}
                            </p>
                            <p className="text-gray-600">
                                {t("about_mission_secondary")}
                            </p>
                        </div>
                        <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Our Mission"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center mb-12">
                            {t("why_choose_us")}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                                    <svg
                                        className="w-7 h-7 text-indigo-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                        ></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {t("easy_search")}
                                </h3>
                                <p className="text-gray-600">
                                    {t("easy_search_desc")}
                                </p>
                            </div>
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                                    <svg
                                        className="w-7 h-7 text-emerald-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        ></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {t("verified_listings")}
                                </h3>
                                <p className="text-gray-600">
                                    {t("verified_listings_desc")}
                                </p>
                            </div>
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                                    <svg
                                        className="w-7 h-7 text-blue-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        ></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {t("support_247")}
                                </h3>
                                <p className="text-gray-600">
                                    {t("support_247_desc")}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="bg-indigo-900 rounded-3xl p-12 text-white">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    10,000+
                                </div>
                                <div className="text-indigo-200">
                                    {t("listings")}
                                </div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    500+
                                </div>
                                <div className="text-indigo-200">
                                    {t("cities")}
                                </div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    50,000+
                                </div>
                                <div className="text-indigo-200">
                                    {t("happy_customers")}
                                </div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">
                                    4.8
                                </div>
                                <div className="text-indigo-200">
                                    {t("average_rating")}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
 
            </div>
        </AuthenticatedLayout>
    );
}
