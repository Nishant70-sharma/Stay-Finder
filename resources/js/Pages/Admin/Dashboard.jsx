import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";

export default function Dashboard({ stats, signupChart = [] }) {
    const maxSignupCount = Math.max(
        ...signupChart.map((item) => item.count),
        1,
    );
    const statItems = [
        {
            label: "Users",
            value: stats.users,
            href: route("admin.users"),
            className: "border-blue-200 bg-blue-50 text-blue-700",
            hoverClassName: "hover:border-blue-300 hover:bg-blue-100",
        },
        {
            label: "Admins",
            value: stats.admins,
            href: route("admin.users"),
            className: "border-indigo-200 bg-indigo-50 text-indigo-700",
            hoverClassName: "hover:border-indigo-300 hover:bg-indigo-100",
        },
        {
            label: "Listings",
            value: stats.listings,
            href: route("admin.listings"),
            className: "border-emerald-200 bg-emerald-50 text-emerald-700",
            hoverClassName: "hover:border-emerald-300 hover:bg-emerald-100",
        },
        {
            label: "Categories",
            value: stats.categories,
            href: route("admin.categories"),
            className: "border-amber-200 bg-amber-50 text-amber-700",
            hoverClassName: "hover:border-amber-300 hover:bg-amber-100",
        },
    ];

    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="mx-auto max-w-7xl">
                <div className="space-y-8">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {statItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`rounded-lg border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${item.className} ${item.hoverClassName}`}
                            >
                                <p className="text-sm font-semibold opacity-80">
                                    {item.label}
                                </p>
                                <p className="mt-2 text-3xl font-bold">
                                    {item.value}
                                </p>
                            </Link>
                        ))}
                    </div>

                    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    User Signups
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Last 6 months
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex h-72 items-end gap-3 border-b border-l border-gray-200 px-3 pt-4">
                            {signupChart.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                >
                                    <div className="text-xs font-semibold text-gray-600">
                                        {item.count}
                                    </div>
                                    <div
                                        className="w-full max-w-16 rounded-t-md bg-indigo-500 transition hover:bg-indigo-600"
                                        style={{
                                            height: `${Math.max(
                                                (item.count /
                                                    maxSignupCount) *
                                                    100,
                                                item.count > 0 ? 8 : 0,
                                            )}%`,
                                        }}
                                        title={`${item.count} signups`}
                                    />
                                    <div className="text-xs font-medium text-gray-500">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </AdminLayout>
    );
}
