import { Link, usePage } from "@inertiajs/react";

export default function AdminLayout({ title, children }) {
    const user = usePage().props.auth?.user;

    const navItems = [
        {
            label: "Dashboard",
            href: route("admin.dashboard"),
            active: route().current("admin.dashboard"),
        },
        {
            label: "Users",
            href: route("admin.users"),
            active: route().current("admin.users"),
        },
        {
            label: "Categories",
            href: route("admin.categories"),
            active: route().current("admin.categories"),
        },
        {
            label: "Listings",
            href: route("admin.listings"),
            active: route().current("admin.listings"),
        },
        {
            label: "Public Site",
            href: "/",
            active: false,
        },
        {
            label: "Profile",
            href: route("profile.edit"),
            active: route().current("profile.edit"),
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900">
            <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-gray-200 bg-white lg:flex lg:flex-col">
                <div className="flex h-16 items-center border-b border-gray-200 px-6">
                    <Link
                        href={route("admin.dashboard")}
                        className="text-xl font-bold text-indigo-700"
                    >
                        StayFinder Admin
                    </Link>
                </div>

                <nav className="flex-1 space-y-1 px-4 py-5">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`block rounded-md px-3 py-2 text-sm font-semibold transition ${
                                item.active
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="border-t border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-900">
                        {user?.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-500">
                        {user?.email}
                    </p>
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="mt-4 w-full rounded-md border border-gray-300 px-3 py-2 text-left text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        Log Out
                    </Link>
                </div>
            </aside>

            <div className="lg:pl-64">
                <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
                    <div className="flex min-h-16 flex-col justify-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                                    Admin
                                </p>
                                <h1 className="text-xl font-bold text-gray-900">
                                    {title}
                                </h1>
                            </div>
                            <Link
                                href="/"
                                className="rounded-md bg-gray-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-gray-700"
                            >
                                View Site
                            </Link>
                        </div>

                        <nav className="flex gap-2 overflow-x-auto lg:hidden">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold ${
                                        item.active
                                            ? "bg-indigo-50 text-indigo-700"
                                            : "text-gray-600"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </header>

                <main className="px-4 py-8 sm:px-6 lg:px-8">{children}</main>
            </div>
        </div>
    );
}
