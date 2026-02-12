import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Mental Health Resources
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            If you're struggling, please reach out. Help is available.
          </p>

          <div className="mt-8 rounded-lg bg-red-50 p-6">
            <h2 className="text-xl font-bold text-red-900">
              In Crisis? Get Help Now
            </h2>
            <p className="mt-2 text-red-900">
              If you're thinking about suicide or self-harm, please contact one
              of these resources immediately:
            </p>
          </div>

          <div className="mt-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Crisis Hotlines (US)
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle>988 Suicide & Crisis Lifeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-gray-900">988</p>
                    <p className="mt-2 text-sm text-gray-600">
                      Call or text 988 for 24/7 crisis support. Free and
                      confidential.
                    </p>
                    <a
                      href="https://988lifeline.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      988lifeline.org
                    </a>
                  </CardContent>
                </Card>

                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle>Crisis Text Line</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-bold text-gray-900">
                      Text "HELLO" to 741741
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      Free, 24/7 crisis support via text. Trained counselors
                      available.
                    </p>
                    <a
                      href="https://www.crisistextline.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      crisistextline.org
                    </a>
                  </CardContent>
                </Card>

                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle>
                      National Suicide Prevention Lifeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-gray-900">
                      1-800-273-8255
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      24/7 support for people in distress or emotional crisis.
                    </p>
                    <a
                      href="https://suicidepreventionlifeline.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      suicidepreventionlifeline.org
                    </a>
                  </CardContent>
                </Card>

                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle>Veterans Crisis Line</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-gray-900">
                      1-800-273-8255, Press 1
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      Or text 838255. Support for veterans and their families.
                    </p>
                    <a
                      href="https://www.veteranscrisisline.net/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      veteranscrisisline.net
                    </a>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Find a Therapist
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Psychology Today</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Comprehensive directory of therapists. Filter by location,
                      insurance, specialty, and more.
                    </p>
                    <a
                      href="https://www.psychologytoday.com/us/therapists"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      psychologytoday.com/us/therapists
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>SAMHSA Treatment Locator</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Find mental health and substance abuse treatment facilities.
                      Government resource.
                    </p>
                    <a
                      href="https://findtreatment.samhsa.gov/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      findtreatment.samhsa.gov
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Open Path Collective</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Affordable therapy ($30-$80 per session). For those without
                      insurance or high deductibles.
                    </p>
                    <a
                      href="https://openpathcollective.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      openpathcollective.org
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>National Alliance on Mental Illness (NAMI)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Free support, education, and advocacy. HelpLine: 1-800-950-6264
                    </p>
                    <a
                      href="https://www.nami.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      nami.org
                    </a>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Online Therapy Platforms
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>BetterHelp</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Online therapy via video, phone, or messaging. Licensed
                      therapists. Subscription-based.
                    </p>
                    <a
                      href="https://www.betterhelp.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      betterhelp.com
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Talkspace</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Text, video, and audio therapy. Licensed therapists. Some
                      insurance accepted.
                    </p>
                    <a
                      href="https://www.talkspace.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      talkspace.com
                    </a>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Specialized Support
              </h2>
              <div className="mt-6 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>
                      National Domestic Violence Hotline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-900">
                      1-800-799-7233
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      24/7 support for domestic violence survivors. Text "START"
                      to 88788.
                    </p>
                    <a
                      href="https://www.thehotline.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      thehotline.org
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>RAINN (Rape, Abuse & Incest National Network)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-900">
                      1-800-656-4673
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Sexual assault hotline. Free, confidential, 24/7.
                    </p>
                    <a
                      href="https://www.rainn.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      rainn.org
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Trevor Project (LGBTQ+ Youth)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-900">
                      1-866-488-7386
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Crisis support for LGBTQ+ young people. Text "START" to
                      678-678.
                    </p>
                    <a
                      href="https://www.thetrevorproject.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      thetrevorproject.org
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Trans Lifeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-900">
                      US: 1-877-565-8860 | Canada: 1-877-330-6366
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Peer support hotline for transgender people, run by
                      transgender people.
                    </p>
                    <a
                      href="https://translifeline.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      translifeline.org
                    </a>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="rounded-lg bg-blue-50 p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Remember
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                This assessment is educational. It's not therapy or medical
                advice. If you're experiencing distress, reach out to one of
                these resources or a mental health professional.
              </p>
              <p className="mt-2 text-sm text-gray-700">
                You don't have to struggle alone. Help is available.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
