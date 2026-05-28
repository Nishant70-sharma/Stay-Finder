<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'listings' => \App\Models\Listing::with('category')
            ->where('is_active', true)
            ->whereHas('category', fn ($query) => $query->where('is_active', true))
            ->get(),
    ]);
});



Route::get('/about', function () {
    return Inertia::render('About', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('about');

Route::get('/contact', function () {
    return Inertia::render('Contact', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('contact');

Route::get('/dashboard', function () {
    if (request()->user()?->is_admin) {
        return redirect()->route('admin.dashboard');
    }

    return Inertia::render('Dashboard', [
        'listings' => \App\Models\Listing::with('category')
            ->where('is_active', true)
            ->whereHas('category', fn ($query) => $query->where('is_active', true))
            ->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/listings/{listing}', function (\App\Models\Listing $listing) {
    abort_unless(
        request()->user()?->is_admin || ($listing->is_active && $listing->category?->is_active),
        404
    );

    return Inertia::render('Listing/Show', [
        'listing' => $listing->load('category'),
    ]);
})->middleware(['auth', 'verified'])->name('listings.show');

Route::redirect('/admin', '/admin/dashboard')->middleware(['auth', 'verified']);

Route::get('/admin/dashboard', function () {
    abort_unless(request()->user()?->is_admin, 403);

    $users = \App\Models\User::latest()
        ->get(['id', 'name', 'email', 'is_admin', 'created_at']);

    $listings = \App\Models\Listing::with('category')
        ->latest()
        ->get();
    $signupChart = collect(range(5, 0))->map(function ($monthsAgo) {
        $date = now()->subMonths($monthsAgo);

        return [
            'label' => $date->format('M'),
            'count' => \App\Models\User::whereBetween('created_at', [
                $date->copy()->startOfMonth(),
                $date->copy()->endOfMonth(),
            ])->count(),
        ];
    });

    return Inertia::render('Admin/Dashboard', [
        'stats' => [
            'users' => $users->count(),
            'admins' => $users->where('is_admin', true)->count(),
            'listings' => $listings->count(),
            'categories' => \App\Models\Category::count(),
        ],
        'signupChart' => $signupChart,
        'users' => $users,
        'listings' => $listings,
    ]);
})->middleware(['auth', 'verified'])->name('admin.dashboard');

Route::get('/admin/users', function () {
    abort_unless(request()->user()?->is_admin, 403);

    return Inertia::render('Admin/Users', [
        'users' => \App\Models\User::latest()
            ->get(['id', 'name', 'email', 'is_admin', 'is_active', 'created_at']),
    ]);
})->middleware(['auth', 'verified'])->name('admin.users');

Route::post('/admin/users', function (Request $request) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'],
        'password' => ['required', 'string', 'min:8'],
        'is_admin' => ['required', 'boolean'],
        'is_active' => ['required', 'boolean'],
    ]);

    \App\Models\User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
        'is_admin' => $validated['is_admin'],
        'is_active' => $validated['is_active'],
    ]);

    return redirect()->route('admin.users');
})->middleware(['auth', 'verified'])->name('admin.users.store');

Route::patch('/admin/users/{user}', function (Request $request, \App\Models\User $user) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => [
            'required',
            'string',
            'lowercase',
            'email',
            'max:255',
            Rule::unique('users', 'email')->ignore($user->id),
        ],
        'password' => ['nullable', 'string', 'min:8'],
        'is_admin' => ['required', 'boolean'],
        'is_active' => ['required', 'boolean'],
    ]);

    if ($request->user()->is($user) && !$validated['is_admin']) {
        throw \Illuminate\Validation\ValidationException::withMessages([
            'is_admin' => 'You cannot remove admin access from your own account.',
        ]);
    }

    if ($request->user()->is($user) && !$validated['is_active']) {
        throw \Illuminate\Validation\ValidationException::withMessages([
            'is_active' => 'You cannot deactivate your own account.',
        ]);
    }

    $user->fill([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'is_admin' => $validated['is_admin'],
        'is_active' => $validated['is_active'],
    ]);

    if (!empty($validated['password'])) {
        $user->password = Hash::make($validated['password']);
    }

    $user->save();

    return redirect()->route('admin.users');
})->middleware(['auth', 'verified'])->name('admin.users.update');

Route::patch('/admin/users/{user}/toggle-active', function (Request $request, \App\Models\User $user) {
    abort_unless($request->user()?->is_admin, 403);

    if ($request->user()->is($user)) {
        throw \Illuminate\Validation\ValidationException::withMessages([
            'user' => 'You cannot deactivate your own account.',
        ]);
    }

    $user->update(['is_active' => !$user->is_active]);

    return redirect()->route('admin.users');
})->middleware(['auth', 'verified'])->name('admin.users.toggle-active');

Route::delete('/admin/users/{user}', function (Request $request, \App\Models\User $user) {
    abort_unless($request->user()?->is_admin, 403);

    if ($request->user()->is($user)) {
        throw \Illuminate\Validation\ValidationException::withMessages([
            'user' => 'You cannot delete your own account.',
        ]);
    }

    $user->delete();

    return redirect()->route('admin.users');
})->middleware(['auth', 'verified'])->name('admin.users.destroy');

Route::get('/admin/categories', function () {
    abort_unless(request()->user()?->is_admin, 403);

    return Inertia::render('Admin/Categories', [
        'categories' => \App\Models\Category::withCount('listings')
            ->latest()
            ->get(),
    ]);
})->middleware(['auth', 'verified'])->name('admin.categories');

Route::post('/admin/categories', function (Request $request) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255', 'unique:categories,name'],
        'is_active' => ['required', 'boolean'],
    ]);

    \App\Models\Category::create($validated);

    return redirect()->route('admin.categories');
})->middleware(['auth', 'verified'])->name('admin.categories.store');

Route::patch('/admin/categories/{category}', function (Request $request, \App\Models\Category $category) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'name' => [
            'required',
            'string',
            'max:255',
            Rule::unique('categories', 'name')->ignore($category->id),
        ],
        'is_active' => ['required', 'boolean'],
    ]);

    $category->update($validated);

    return redirect()->route('admin.categories');
})->middleware(['auth', 'verified'])->name('admin.categories.update');

Route::patch('/admin/categories/{category}/toggle-active', function (Request $request, \App\Models\Category $category) {
    abort_unless($request->user()?->is_admin, 403);

    $category->update(['is_active' => !$category->is_active]);

    return redirect()->route('admin.categories');
})->middleware(['auth', 'verified'])->name('admin.categories.toggle-active');

Route::delete('/admin/categories/{category}', function (Request $request, \App\Models\Category $category) {
    abort_unless($request->user()?->is_admin, 403);

    if ($category->listings()->exists()) {
        throw \Illuminate\Validation\ValidationException::withMessages([
            'category' => 'Move or delete listings in this category before deleting it.',
        ]);
    }

    $category->delete();

    return redirect()->route('admin.categories');
})->middleware(['auth', 'verified'])->name('admin.categories.destroy');

Route::get('/admin/listings', function () {
    abort_unless(request()->user()?->is_admin, 403);

    return Inertia::render('Admin/Listings', [
        'listings' => \App\Models\Listing::with('category')
            ->latest()
            ->get(),
        'categories' => \App\Models\Category::orderBy('name')->get(),
    ]);
})->middleware(['auth', 'verified'])->name('admin.listings');

Route::post('/admin/listings', function (Request $request) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'description' => ['nullable', 'string'],
        'category_id' => ['required', 'exists:categories,id'],
        'price' => ['required', 'numeric', 'min:0'],
        'address' => ['required', 'string', 'max:255'],
        'city' => ['required', 'string', 'max:255'],
        'phone' => ['required', 'string', 'max:20'],
        'is_active' => ['required', 'boolean'],
        'image' => ['nullable', 'image', 'max:2048'],
    ]);

    if ($request->hasFile('image')) {
        $validated['image'] = '/storage/' . $request->file('image')->store('listings', 'public');
    }

    \App\Models\Listing::create($validated);

    return redirect()->route('admin.listings');
})->middleware(['auth', 'verified'])->name('admin.listings.store');

Route::patch('/admin/listings/{listing}', function (Request $request, \App\Models\Listing $listing) {
    abort_unless($request->user()?->is_admin, 403);

    $validated = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'description' => ['nullable', 'string'],
        'category_id' => ['required', 'exists:categories,id'],
        'price' => ['required', 'numeric', 'min:0'],
        'address' => ['required', 'string', 'max:255'],
        'city' => ['required', 'string', 'max:255'],
        'phone' => ['required', 'string', 'max:20'],
        'is_active' => ['required', 'boolean'],
        'image' => ['nullable', 'image', 'max:2048'],
    ]);

    if ($request->hasFile('image')) {
        if ($listing->image && str_starts_with($listing->image, '/storage/listings/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $listing->image));
        }

        $validated['image'] = '/storage/' . $request->file('image')->store('listings', 'public');
    } else {
        unset($validated['image']);
    }

    $listing->update($validated);

    return redirect()->route('admin.listings');
})->middleware(['auth', 'verified'])->name('admin.listings.update');

Route::patch('/admin/listings/{listing}/toggle-active', function (Request $request, \App\Models\Listing $listing) {
    abort_unless($request->user()?->is_admin, 403);

    $listing->update(['is_active' => !$listing->is_active]);

    return redirect()->route('admin.listings');
})->middleware(['auth', 'verified'])->name('admin.listings.toggle-active');

Route::delete('/admin/listings/{listing}', function (Request $request, \App\Models\Listing $listing) {
    abort_unless($request->user()?->is_admin, 403);

    if ($listing->image && str_starts_with($listing->image, '/storage/listings/')) {
        Storage::disk('public')->delete(str_replace('/storage/', '', $listing->image));
    }

    $listing->delete();

    return redirect()->route('admin.listings');
})->middleware(['auth', 'verified'])->name('admin.listings.destroy');


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
