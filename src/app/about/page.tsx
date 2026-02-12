import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900">
            About This Assessment
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            A research-grounded tool for understanding yourself better.
          </p>

          <div className="mt-12 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">What It Is</h2>
              <p className="mt-4 text-gray-700">
                This is a comprehensive personality assessment that takes 35-45
                minutes to complete. It measures core psychological constructs
                based on decades of research in personality, attachment,
                emotion, and behavior science.
              </p>
              <p className="mt-4 text-gray-700">
                You'll answer 180-220 questions across 10 modules covering
                personality traits, attachment patterns, emotional regulation,
                communication styles, coping strategies, values, cognitive
                patterns, and work preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                What It Measures
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personality</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Big Five traits (Openness, Conscientiousness,
                      Extraversion, Agreeableness, Neuroticism) with detailed
                      facets.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Attachment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      How you relate in close relationships. Maps to secure,
                      anxious, dismissive, or fearful patterns.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Emotion Regulation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      How you handle emotions, your triggers, and what helps you
                      calm down or spirals you.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Communication</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Your conflict styles, triggers, and repair patterns in
                      relationships.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Coping</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      How you respond to stress. Problem-focused, emotion-focused,
                      or avoidant strategies.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Values</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      What drives you at a core level. Your values hierarchy and
                      character strengths.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Cognitive Patterns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Perfectionism, rejection sensitivity, self-compassion, and
                      tolerance for uncertainty.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Work Style</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Career interests, ideal environments, collaboration style,
                      and motivation drivers.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">How It Works</h2>
              <div className="mt-6 space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Answer Questions
                    </h3>
                    <p className="mt-1 text-gray-600">
                      Rate how much you agree or disagree with statements about
                      yourself. Most use a 5-point scale. Be honest—no right
                      answers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Scoring & Analysis
                    </h3>
                    <p className="mt-1 text-gray-600">
                      Your responses are scored on validated psychological
                      constructs. We compare your scores to population norms to
                      show where you fall.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Get Your Report
                    </h3>
                    <p className="mt-1 text-gray-600">
                      Receive a 25-40 page report with detailed explanations,
                      growth edges, blind spots, and custom AI prompts.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                What It's NOT
              </h2>
              <div className="mt-4 space-y-2 text-gray-700">
                <p>
                  <strong>Not a diagnosis.</strong> This does not diagnose
                  mental health conditions or disorders.
                </p>
                <p>
                  <strong>Not therapy.</strong> This is educational. It doesn't
                  replace professional mental health care.
                </p>
                <p>
                  <strong>Not predictive.</strong> Results describe patterns,
                  not destiny. People change.
                </p>
                <p>
                  <strong>Not clinical validation.</strong> While based on
                  research, this specific tool has not undergone formal
                  validation studies.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Research Foundations
              </h2>
              <p className="mt-4 text-gray-700">
                This assessment draws from established psychological research:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-gray-700">
                <li>Big Five personality model (IPIP, NEO-FFI, BFI-2)</li>
                <li>Attachment theory (ECR-R, ECR-S)</li>
                <li>Emotion regulation (DERS)</li>
                <li>Conflict styles (Thomas-Kilmann)</li>
                <li>Coping strategies (Brief COPE, CISS)</li>
                <li>Values research (Schwartz PVQ)</li>
                <li>And more (see References page for full list)</li>
              </ul>
              <p className="mt-4 text-gray-700">
                We've written original items that map to these constructs
                without copying proprietary questionnaires.
              </p>
            </section>

            <section className="rounded-lg bg-yellow-50 p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Important Notice
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                This is an educational tool, not medical advice. If you're
                experiencing distress, please consult a licensed mental health
                professional.
              </p>
            </section>

            <div className="text-center">
              <Link href="/assessment/start">
                <Button size="lg">Start Your Assessment</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
