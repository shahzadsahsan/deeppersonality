import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="mt-4 text-xl text-gray-600">
            Your privacy is built into the architecture.
          </p>

          <div className="mt-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                No Account Required
              </h2>
              <p className="mt-4 text-gray-700">
                We don't require login, email, or account creation. When you
                start an assessment, we generate a private token. That's your
                key to access your results.
              </p>
              <p className="mt-4 text-gray-700">
                This token is a random string that's impossible to guess. Only
                someone with the exact URL can access your data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                What We Collect
              </h2>
              <ul className="mt-4 list-inside list-disc space-y-2 text-gray-700">
                <li>
                  <strong>Optional demographic info:</strong> Name, pronouns,
                  age range (you can skip these)
                </li>
                <li>
                  <strong>Assessment responses:</strong> Your answers to
                  questions
                </li>
                <li>
                  <strong>Scores:</strong> Computed scores based on your
                  responses
                </li>
                <li>
                  <strong>Timestamps:</strong> When you started, completed, and
                  when data expires
                </li>
              </ul>
              <p className="mt-4 text-gray-700">
                We do NOT collect:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-2 text-gray-700">
                <li>Email addresses (unless you choose to email yourself results)</li>
                <li>IP addresses</li>
                <li>Payment information (this is free)</li>
                <li>Tracking cookies</li>
                <li>Social media connections</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                How We Store Data
              </h2>
              <p className="mt-4 text-gray-700">
                Your responses are stored encrypted in our database. They're
                linked only to your private token, not to any personally
                identifiable information.
              </p>
              <p className="mt-4 text-gray-700">
                We use industry-standard encryption both in transit (HTTPS) and
                at rest.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Auto-Delete After 90 Days
              </h2>
              <p className="mt-4 text-gray-700">
                All assessment data is automatically deleted 90 days after
                completion. No exceptions.
              </p>
              <p className="mt-4 text-gray-700">
                This is hardcoded into the system. We run an automated job that
                permanently removes expired data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Delete Anytime
              </h2>
              <p className="mt-4 text-gray-700">
                Don't want to wait 90 days? You can delete your data immediately
                from your results page.
              </p>
              <p className="mt-4 text-gray-700">
                Click "Delete My Data" and it's gone. Permanently. No recovery.
                We honor all deletion requests within 24 hours (usually
                instantly).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                We Don't Sell Your Data
              </h2>
              <p className="mt-4 text-gray-700">Never. Not to anyone.</p>
              <p className="mt-4 text-gray-700">
                We don't share, sell, or rent your assessment data to third
                parties for marketing or any other purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Research Use
              </h2>
              <p className="mt-4 text-gray-700">
                We may use aggregated, anonymized data for research purposes
                (e.g., "What percentage of users score high in Openness?").
              </p>
              <p className="mt-4 text-gray-700">
                This never includes individual responses or anything that could
                identify you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Security</h2>
              <p className="mt-4 text-gray-700">
                We take security seriously:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-gray-700">
                <li>HTTPS encryption for all traffic</li>
                <li>Database encryption at rest</li>
                <li>Private tokens use cryptographically secure random generation</li>
                <li>Regular security audits</li>
                <li>No third-party analytics or tracking scripts</li>
              </ul>
              <p className="mt-4 text-gray-700">
                That said, no system is 100% secure. Keep your private link safe.
                Anyone with the link can access your results.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Changes to This Policy
              </h2>
              <p className="mt-4 text-gray-700">
                We'll update this page if our privacy practices change. The date
                at the bottom shows when it was last updated.
              </p>
              <p className="mt-4 text-gray-700">
                Material changes will be noted prominently on the site before
                they take effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Questions?</h2>
              <p className="mt-4 text-gray-700">
                If you have privacy concerns or questions, contact us at
                privacy@[yourdomain].com
              </p>
            </section>

            <div className="mt-12 border-t border-gray-200 pt-8">
              <p className="text-sm text-gray-500">
                Last updated: January 2026
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
