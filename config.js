/*
  Fathy's Cafe - shared configuration for the 3 apps (Customer index.html, Cashier cashier.html, Admin admin.html).
  Put the values of your NEW Supabase project here once. All three apps read this file,
  so they always talk to the same database.
  Keep this file in the same folder as the three HTML files.
*/
window.FATHY_CONFIG = {
  // Supabase > Project Settings > API > Project URL
  SUPABASE_URL: 'https://fjloewwymfkuvbjrvjed.supabase.co',
  // Supabase > Project Settings > API > anon / publishable key (never the service_role key)
  SUPABASE_ANON_KEY: 'sb_publishable_FC1b9EyoRNUpYFFl3G_KXQ_gbQiIHHh',
  // Restaurant slug used when the link has no ?r=... (leave empty to always require ?r=slug)
  DEFAULT_RESTAURANT_SLUG: 'fathy',
  // Staff/customer usernames are mapped to u.<username>@<domain> internally.
  // Must match the domain used when the accounts are created in the new database.
  USER_EMAIL_DOMAIN: 'gmail.com',
  // Storage bucket (public) used for menu / logo images
  STORAGE_BUCKET: 'menu-images'
};
