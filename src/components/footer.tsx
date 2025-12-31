export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white py-12 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-serif text-lg font-bold text-emerald-900 dark:text-emerald-400">
          Komorebi
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Sunlight filtering through trees
        </p>
        <div className="mt-8 flex justify-center space-x-6">
          <a
            href="#"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <span className="sr-only">GitHub</span>
            GitHub
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <span className="sr-only">X</span>X
          </a>
        </div>
        <p className="mt-8 text-xs text-gray-400 dark:text-gray-500">
          &copy; 2025 Komorebi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
