import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import OnboardingForm from "./onboarding-form";

export default async function OnboardingPage() {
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
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8 dark:bg-zinc-900">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Welcome!
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            One more step to complete your profile.
          </p>
        </div>

        <div className="border border-gray-100 bg-white px-6 py-8 shadow-xl ring-1 ring-gray-900/5 sm:rounded-lg sm:px-10 dark:border-zinc-700 dark:bg-zinc-800">
          <OnboardingForm userId={user.id} />
        </div>
      </div>
    </div>
  );
}
