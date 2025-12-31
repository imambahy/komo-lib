import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/navbar";

export default async function Home() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          // ignore
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Tampilan untuk Pengunjung (Belum Login)
  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-24 text-center">
        <h1 className="font-serif text-5xl font-bold tracking-tight text-emerald-900 dark:text-emerald-400">
          Komorebi
        </h1>
        <p className="mt-4 font-serif text-xl font-medium text-emerald-700/60 italic dark:text-emerald-300/60">
          Sunlight filtering through trees
        </p>
        <p className="mt-6 max-w-md text-gray-600 dark:text-gray-400">
          A quiet space to read, write, and share your stories without
          distraction.
        </p>
        <Link
          href="/login"
          className="mt-8 rounded-full bg-emerald-700 px-8 py-3 text-lg font-medium text-white shadow-lg shadow-emerald-700/20 transition-all hover:scale-105 hover:bg-emerald-800"
        >
          Start Reading
        </Link>
      </div>
    );
  }

  // check if user has profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .single();

  // if user has no profile or username is empty, redirect to onboarding
  if (!profile || !profile.username) {
    redirect("/onboarding");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-gray-100 pb-8 dark:border-zinc-800">
        <h1 className="font-serif text-3xl font-bold text-gray-900 dark:text-gray-100">
          Your Feed
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Stories curated for you today.
        </p>
      </div>

      {/* Placeholder Feed State */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-12 text-center dark:border-zinc-700 dark:bg-zinc-800/50">
        <p className="text-gray-500 dark:text-gray-400">No articles yet.</p>
        <Link
          href="/write"
          className="mt-4 font-medium text-emerald-600 hover:text-emerald-700 hover:underline"
        >
          Be the first writer!
        </Link>
      </div>
    </div>
  );
}
