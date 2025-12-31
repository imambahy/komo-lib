import AuthForm from "./auth-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const error = params.error;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8 dark:bg-zinc-900">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Komorebi
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Login to start reading and writing
          </p>
        </div>

        <div className="border border-gray-100 bg-white px-6 py-8 shadow-xl ring-1 ring-gray-900/5 sm:rounded-lg sm:px-10 dark:border-zinc-700 dark:bg-zinc-800">
          <AuthForm error={error} />
        </div>
      </div>
    </div>
  );
}
