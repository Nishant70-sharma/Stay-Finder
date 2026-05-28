import AdminLayout from "@/Layouts/AdminLayout";
import DangerButton from "@/Components/DangerButton";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import { Head, Link, router, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Listings({ listings, categories }) {
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [maxPrice, setMaxPrice] = useState("");
    const [mode, setMode] = useState(null);
    const [selectedListing, setSelectedListing] = useState(null);

    const categoryNames = Array.from(
        new Set(
            listings
                .map((listing) => listing.category?.name)
                .filter(Boolean),
        ),
    );

    const {
        data,
        setData,
        post,
        delete: destroy,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        title: "",
        description: "",
        category_id: "",
        is_active: true,
        price: "",
        address: "",
        city: "",
        phone: "",
        image: null,
        _method: "post",
    });

    const filteredListings = listings.filter((listing) => {
        const category = listing.category?.name;
        const price = Number(listing.price);
        const max = maxPrice === "" ? null : Number(maxPrice);

        const matchesCategory =
            categoryFilter === "all" || category === categoryFilter;
        const matchesMaxPrice =
            max === null || (!Number.isNaN(price) && price <= max);

        return matchesCategory && matchesMaxPrice;
    });

    const selectedCategory = categories.find(
        (category) => String(category.id) === String(data.category_id),
    );
    const selectedPriceSuffix =
        selectedCategory?.name === "hotel" ? "/ night" : "/ month";
    const listingPriceSuffix = (listing) =>
        listing.category?.name === "hotel" ? "/ night" : "/ month";

    const closeModal = () => {
        setMode(null);
        setSelectedListing(null);
        reset();
        clearErrors();
    };

    const openCreateModal = () => {
        clearErrors();
        setSelectedListing(null);
        setData({
            title: "",
            description: "",
            category_id: categories[0]?.id ?? "",
            is_active: true,
            price: "",
            address: "",
            city: "",
            phone: "",
            image: null,
            _method: "post",
        });
        setMode("create");
    };

    const openEditModal = (listing) => {
        clearErrors();
        setSelectedListing(listing);
        setData({
            title: listing.title ?? "",
            description: listing.description ?? "",
            category_id: listing.category_id ?? listing.category?.id ?? "",
            is_active: Boolean(listing.is_active),
            price: listing.price ?? "",
            address: listing.address ?? "",
            city: listing.city ?? "",
            phone: listing.phone ?? "",
            image: null,
            _method: "patch",
        });
        setMode("edit");
    };

    const openDeleteModal = (listing) => {
        clearErrors();
        setSelectedListing(listing);
        setMode("delete");
    };

    const submitForm = (event) => {
        event.preventDefault();

        if (mode === "create") {
            post(route("admin.listings.store"), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: closeModal,
            });
            return;
        }

        post(route("admin.listings.update", selectedListing.id), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const deleteListing = () => {
        destroy(route("admin.listings.destroy", selectedListing.id), {
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const toggleActive = (listing) => {
        router.patch(route("admin.listings.toggle-active", listing.id), null, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout title="Listings">
            <Head title="Admin Listings" />

            <section className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Listings
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Review PG and hotel listings published on the site.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                        Create Listing
                    </button>
                </div>

                <div className="grid gap-3 border-b border-gray-200 px-5 py-4 sm:grid-cols-[220px_180px]">
                    <select
                        value={categoryFilter}
                        onChange={(event) =>
                            setCategoryFilter(event.target.value)
                        }
                        className="w-full rounded-md border-gray-300 text-sm capitalize shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                        <option value="all">All categories</option>
                        {categoryNames.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(event.target.value)}
                        placeholder="Max price"
                        className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Title
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Type
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    City
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Phone
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Price
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Status
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {filteredListings.map((listing) => (
                                <tr key={listing.id}>
                                    <td className="px-5 py-4 font-medium text-gray-900">
                                        {listing.title}
                                    </td>
                                    <td className="px-5 py-4 capitalize text-gray-600">
                                        {listing.category?.name ?? "-"}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {listing.city}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {listing.phone ?? "-"}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        Rs.{" "}
                                        {Number(
                                            listing.price,
                                        ).toLocaleString()}
                                        <span className="ml-1 text-xs text-gray-500">
                                            {listingPriceSuffix(listing)}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                listing.is_active
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {listing.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <Link
                                            href={route(
                                                "listings.show",
                                                listing.id,
                                            )}
                                            className="font-semibold text-indigo-600 hover:text-indigo-800"
                                        >
                                            View
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openEditModal(listing)
                                            }
                                            className="ml-4 font-semibold text-indigo-600 hover:text-indigo-800"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleActive(listing)
                                            }
                                            className="ml-4 font-semibold text-amber-600 hover:text-amber-800"
                                        >
                                            {listing.is_active
                                                ? "Deactivate"
                                                : "Activate"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openDeleteModal(listing)
                                            }
                                            className="ml-4 font-semibold text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredListings.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="px-5 py-10 text-center text-sm text-gray-500"
                                    >
                                        No listings match the selected filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <Modal
                show={mode === "create" || mode === "edit"}
                onClose={closeModal}
            >
                <form onSubmit={submitForm} className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {mode === "create" ? "Create Listing" : "Edit Listing"}
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                            <span className="text-sm font-medium text-gray-700">
                                Title
                            </span>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(event) =>
                                    setData("title", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.title}
                                </p>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Category
                            </span>
                            <select
                                value={data.category_id}
                                onChange={(event) =>
                                    setData("category_id", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm capitalize shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.category_id}
                                </p>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Price{" "}
                                <span className="font-normal text-gray-500">
                                    {selectedPriceSuffix}
                                </span>
                            </span>
                            <input
                                type="number"
                                inputMode="decimal"
                                min="0"
                                value={data.price}
                                onChange={(event) =>
                                    setData("price", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.price && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.price}
                                </p>
                            )}
                        </label>

                        <label className="flex items-center gap-3 self-end pb-2">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(event) =>
                                    setData("is_active", event.target.checked)
                                }
                                className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Active listing
                            </span>
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                City
                            </span>
                            <input
                                type="text"
                                value={data.city}
                                onChange={(event) =>
                                    setData("city", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.city && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.city}
                                </p>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Phone Number
                            </span>
                            <input
                                type="tel"
                                value={data.phone}
                                onChange={(event) =>
                                    setData("phone", event.target.value)
                                }
                                placeholder="919876543210"
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.phone && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.phone}
                                </p>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Image
                            </span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(event) =>
                                    setData(
                                        "image",
                                        event.target.files[0] ?? null,
                                    )
                                }
                                className="mt-1 w-full rounded-md border border-gray-300 text-sm file:mr-4 file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-gray-700 hover:file:bg-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {mode === "edit" && selectedListing?.image && (
                                <p className="mt-1 text-xs text-gray-500">
                                    Leave blank to keep the current image.
                                </p>
                            )}
                            {errors.image && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.image}
                                </p>
                            )}
                        </label>

                        <label className="block sm:col-span-2">
                            <span className="text-sm font-medium text-gray-700">
                                Address
                            </span>
                            <input
                                type="text"
                                value={data.address}
                                onChange={(event) =>
                                    setData("address", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.address && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.address}
                                </p>
                            )}
                        </label>

                        <label className="block sm:col-span-2">
                            <span className="text-sm font-medium text-gray-700">
                                Description
                            </span>
                            <textarea
                                value={data.description}
                                onChange={(event) =>
                                    setData("description", event.target.value)
                                }
                                rows="4"
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.description}
                                </p>
                            )}
                        </label>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-indigo-500 disabled:opacity-25"
                        >
                            {mode === "create" ? "Create" : "Save"}
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal show={mode === "delete"} onClose={closeModal} maxWidth="md">
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Delete Listing
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Are you sure you want to delete{" "}
                        <span className="font-semibold">
                            {selectedListing?.title}
                        </span>
                        ?
                    </p>

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>
                        <DangerButton
                            onClick={deleteListing}
                            disabled={processing}
                        >
                            Delete
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </AdminLayout>
    );
}
