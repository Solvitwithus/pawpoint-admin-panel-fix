import { createClient } from "@supabase/supabase-js";

// replace with your own values
const SUPABASE_URL = "https://rztqcxrrmllhzxvnnhfa.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ6dHFjeHJybWxsaHp4dm5uaGZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxMjYzNTMsImV4cCI6MjA3MTcwMjM1M30.YaUu1g_hIxRJKr8s-WfR5Ko5HvavNnSiVh1HDvp-bZQ";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testConnection() {
  try {
    // 1. Ping Supabase by listing buckets
    let { data: buckets, error } = await supabase.storage.listBuckets();
    if (error) throw error;
    console.log("✅ Connection works. Buckets:", buckets);

    // 2. Try uploading a small text file
    const { data, error: uploadError } = await supabase.storage
      .from("your-public-bucket") // <-- replace with your bucket name
      .upload("test.txt", new Blob(["Hello Supabase!"], { type: "text/plain" }));

    if (uploadError) throw uploadError;
    console.log("✅ Upload success:", data);
  } catch (err) {
    console.error("❌ Test failed:", err.message);
  }
}

testConnection();
