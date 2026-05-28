import AdminLayout from "@/Layouts/AdminLayout";
import DangerButton from "@/Components/DangerButton";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import { Head, router, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Categories({ categories }) {
    const [mode, setMode] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const {
        data,
        setData,
        post,
        patch,
        delete: destroy,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        name: "",
        is_active: true,
    });

    const closeModal = () => {
        setMode(null);
        setSelectedCategory(null);
        reset();
        clearErrors();
    };

    const openCreateModal = () => {
        clearErrors();
        setSelectedCategory(null);
        setData({ name: "", is_active: true });
        setMode("create");
    };

    const openEditModal = (category) => {
        clearErrors();
        setSelectedCategory(category);
        setData({ name: category.name, is_active: Boolean(category.is_active) });
        setMode("edit");
    };

    const openDeleteModal = (category) => {
        clearErrors();
        setSelectedCategory(category);
        setMode("delete");
    };

    const submitForm = (event) => {
        event.preventDefault();

        if (mode === "create") {
            post(route("admin.categories.store"), {
                preserveScroll: true,
                onSuccess: closeModal,
            });
            return;
        }

        patch(route("admin.categories.update", selectedCategory.id), {
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const deleteCategory = () => {
        destroy(route("admin.categories.destroy", selectedCategory.id), {
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const toggleActive = (category) => {
        router.patch(
            route("admin.categories.toggle-active", category.id),
            null,
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <AdminLayout title="Categories">
            <Head title="Admin Categories" />

            <section className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Categories
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Review listing categories and how many listings use each one.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                        Create Category
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Name
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Listings
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Status
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Created
                                </th>
                                <th className="px-5 py-3 text-right font-semibold text-gray-600">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {categories.map((category) => (
                                <tr key={category.id}>
                                    <td className="px-5 py-4 font-medium capitalize text-gray-900">
                                        {category.name}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {category.listings_count}
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                category.is_active
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {category.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {new Date(
                                            category.created_at,
                                        ).toLocaleDateString()}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openEditModal(category)
                                            }
                                            className="font-semibold text-indigo-600 hover:text-indigo-800"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleActive(category)
                                            }
                                            className="ml-4 font-semibold text-amber-600 hover:text-amber-800"
                                        >
                                            {category.is_active
                                                ? "Deactivate"
                                                : "Activate"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openDeleteModal(category)
                                            }
                                            className="ml-4 font-semibold text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <Modal
                show={mode === "create" || mode === "edit"}
                onClose={closeModal}
                maxWidth="md"
            >
                <form onSubmit={submitForm} className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {mode === "create"
                            ? "Create Category"
                            : "Edit Category"}
                    </h2>

                    <label className="mt-6 block">
                        <span className="text-sm font-medium text-gray-700">
                            Name
                        </span>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(event) =>
                                setData("name", event.target.value)
                            }
                            className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.name}
                            </p>
                        )}
                    </label>

                    <label className="mt-4 flex items-center gap-3">
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(event) =>
                                setData("is_active", event.target.checked)
                            }
                            className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                        />
                        <span className="text-sm font-medium text-gray-700">
                            Active category
                        </span>
                    </label>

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
                        Delete Category
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Are you sure you want to delete{" "}
                        <span className="font-semibold">
                            {selectedCategory?.name}
                        </span>
                        ?
                    </p>
                    {selectedCategory?.listings_count > 0 && (
                        <p className="mt-3 text-sm text-amber-700">
                            This category has {selectedCategory.listings_count} listings.
                        </p>
                    )}
                    {errors.category && (
                        <p className="mt-3 text-sm text-red-600">
                            {errors.category}
                        </p>
                    )}

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>
                        <DangerButton
                            onClick={deleteCategory}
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
