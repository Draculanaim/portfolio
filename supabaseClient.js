// Initialize Supabase client
const supabaseUrl = 'https://fimlvslgduwjnqvpxqim.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpbWx2c2xnZHV3am5xdnB4cWltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNDg0MTIsImV4cCI6MjA2OTYyNDQxMn0.x57j15BwTVe-31ICp4XekLhaZXqFbcBgbagI9RRKcoQ';

// Create and expose the client
window.supabase = supabase.createClient(supabaseUrl, supabaseKey);

// Debugging
console.log('Supabase initialized:', window.supabase);