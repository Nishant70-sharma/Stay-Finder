import AdminLayout from "@/Layouts/AdminLayout";
import DangerButton from "@/Components/DangerButton";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import { Head, router, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Users({ users }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [mode, setMode] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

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
        email: "",
        password: "",
        is_admin: false,
        is_active: true,
    });

    const filteredUsers = users.filter((user) => {
        const search = searchTerm.toLowerCase();
        const matchesSearch =
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search);

        const matchesRole =
            roleFilter === "all" ||
            (roleFilter === "admin" && user.is_admin) ||
            (roleFilter === "user" && !user.is_admin);

        return matchesSearch && matchesRole;
    });

    const closeModal = () => {
        setMode(null);
        setSelectedUser(null);
        reset();
        clearErrors();
    };

    const openCreateModal = () => {
        reset();
        clearErrors();
        setSelectedUser(null);
        setData({
            name: "",
            email: "",
            password: "",
            is_admin: false,
            is_active: true,
        });
        setMode("create");
    };

    const openEditModal = (user) => {
        clearErrors();
        setSelectedUser(user);
        setData({
            name: user.name,
            email: user.email,
            password: "",
            is_admin: Boolean(user.is_admin),
            is_active: Boolean(user.is_active),
        });
        setMode("edit");
    };

    const openDeleteModal = (user) => {
        clearErrors();
        setSelectedUser(user);
        setMode("delete");
    };

    const submitForm = (event) => {
        event.preventDefault();

        if (mode === "create") {
            post(route("admin.users.store"), {
                preserveScroll: true,
                onSuccess: closeModal,
            });
            return;
        }

        patch(route("admin.users.update", selectedUser.id), {
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const deleteUser = () => {
        destroy(route("admin.users.destroy", selectedUser.id), {
            preserveScroll: true,
            onSuccess: closeModal,
        });
    };

    const toggleActive = (user) => {
        router.patch(route("admin.users.toggle-active", user.id), null, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout title="Users">
            <Head title="Admin Users" />

            <section className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Users
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage user access and admin roles.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                        Create User
                    </button>
                </div>

                <div className="grid gap-3 border-b border-gray-200 px-5 py-4 sm:grid-cols-[1fr_180px]">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="Filter by name or email"
                        className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                    <select
                        value={roleFilter}
                        onChange={(event) => setRoleFilter(event.target.value)}
                        className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                        <option value="all">All roles</option>
                        <option value="admin">Admins</option>
                        <option value="user">Users</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Name
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Email
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Role
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Status
                                </th>
                                <th className="px-5 py-3 text-left font-semibold text-gray-600">
                                    Joined
                                </th>
                                <th className="px-5 py-3 text-right font-semibold text-gray-600">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {filteredUsers.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-5 py-4 font-medium text-gray-900">
                                        {user.name}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {user.email}
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                user.is_admin
                                                    ? "bg-indigo-100 text-indigo-700"
                                                    : "bg-gray-100 text-gray-700"
                                            }`}
                                        >
                                            {user.is_admin ? "Admin" : "User"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                user.is_active
                                                    ? "bg-emerald-100 text-emerald-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {user.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {new Date(
                                            user.created_at,
                                        ).toLocaleDateString()}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(user)}
                                            className="font-semibold text-indigo-600 hover:text-indigo-800"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => toggleActive(user)}
                                            className="ml-4 font-semibold text-amber-600 hover:text-amber-800"
                                        >
                                            {user.is_active
                                                ? "Deactivate"
                                                : "Activate"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openDeleteModal(user)
                                            }
                                            className="ml-4 font-semibold text-red-600 hover:text-red-800"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-10 text-center text-sm text-gray-500"
                                    >
                                        No users match the selected filters.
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
                        {mode === "create" ? "Create User" : "Edit User"}
                    </h2>

                    <div className="mt-6 grid gap-4">
                        <label className="block">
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

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Email
                            </span>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(event) =>
                                    setData("email", event.target.value)
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-gray-700">
                                Password
                            </span>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(event) =>
                                    setData("password", event.target.value)
                                }
                                placeholder={
                                    mode === "edit"
                                        ? "Leave blank to keep current password"
                                        : ""
                                }
                                className="mt-1 w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </label>

                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_admin}
                                onChange={(event) =>
                                    setData("is_admin", event.target.checked)
                                }
                                className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Admin user
                            </span>
                        </label>

                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(event) =>
                                    setData("is_active", event.target.checked)
                                }
                                className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Active user
                            </span>
                        </label>
                        {errors.is_active && (
                            <p className="text-sm text-red-600">
                                {errors.is_active}
                            </p>
                        )}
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
                        Delete User
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Are you sure you want to delete {selectedUser?.name}?
                    </p>
                    {errors.user && (
                        <p className="mt-3 text-sm text-red-600">
                            {errors.user}
                        </p>
                    )}

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>
                        <DangerButton onClick={deleteUser} disabled={processing}>
                            Delete
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </AdminLayout>
    );
}
