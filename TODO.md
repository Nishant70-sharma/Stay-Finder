
# TODO

## Category support (hotel/pg)

- [x] Create `categories` table migration and seed two entries: `hotel`, `pg`.
- [x] Create migration to add `category_id` to `listings` and backfill from old `listings.type`.
- [x] Drop `listings.type` column after successful backfill.
- [x] Update `Listing` model with `category()` relationship.
- [x] Update `routes/web.php` to eager-load categories when fetching listings.
- [x] Update `resources/js/Pages/Dashboard.jsx` filtering + labels to use `listing.category.name`.
- [x] Update `resources/js/Pages/Welcome.jsx` filtering + labels to use `listing.category.name`.
- [x] Update `ListingSeeder` (and factory if needed) to set `category_id` instead of `type`.
- [x] Run migrations + seeders.
- [x] Quick frontend sanity check: dropdown filters hotel/pg and price label logic works.
