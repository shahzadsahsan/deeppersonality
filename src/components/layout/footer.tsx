import Link from "next/link";

export function Footer() {
  return (
    <footer className="web-only border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">About</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/references"
                  className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  Research
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Privacy</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <p className="text-sm text-gray-600 dark:text-gray-300">No account required</p>
              </li>
              <li>
                <p className="text-sm text-gray-600 dark:text-gray-300">Auto-delete after 90 days</p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Support</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/resources"
                  className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  Crisis Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <p className="text-sm text-gray-600 dark:text-gray-300">Not medical advice</p>
              </li>
              <li>
                <p className="text-sm text-gray-600 dark:text-gray-300">Educational use only</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This assessment is for educational purposes only and does not
            diagnose mental health conditions. If you&apos;re struggling, please
            consult a licensed mental health professional.
          </p>
        </div>
      </div>
    </footer>
  );
}
