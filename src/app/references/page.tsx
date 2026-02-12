import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function ReferencesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Research References
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            This assessment is grounded in decades of psychological research.
          </p>

          <div className="mt-12 space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Personality (Big Five)
              </h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>IPIP (International Personality Item Pool):</strong>{" "}
                  Public-domain personality items measuring the Five-Factor Model.
                  <br />
                  <a
                    href="https://ipip.ori.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    https://ipip.ori.org/
                  </a>
                </li>
                <li>
                  <strong>NEO-FFI (Five-Factor Inventory):</strong> Costa &
                  McCrae's influential personality framework.
                  <br />
                  <span className="text-sm text-gray-500">
                    Costa, P. T., & McCrae, R. R. (1992). Revised NEO Personality
                    Inventory (NEO-PI-R) and NEO Five-Factor Inventory (NEO-FFI)
                    professional manual.
                  </span>
                </li>
                <li>
                  <strong>BFI-2 (Big Five Inventory-2):</strong> Updated version
                  with improved facet measurement.
                  <br />
                  <span className="text-sm text-gray-500">
                    Soto, C. J., & John, O. P. (2017). The next Big Five
                    Inventory (BFI-2): Developing and assessing a hierarchical
                    model with 15 facets.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Attachment</h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>ECR-R (Experiences in Close Relationships-Revised):</strong>{" "}
                  Measures attachment anxiety and avoidance.
                  <br />
                  <span className="text-sm text-gray-500">
                    Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000). An
                    item response theory analysis of self-report measures of adult
                    attachment.
                  </span>
                </li>
                <li>
                  <strong>ECR-S (Short Form):</strong> Brief version for
                  practical use.
                  <br />
                  <span className="text-sm text-gray-500">
                    Wei, M., Russell, D. W., Mallinckrodt, B., & Vogel, D. L.
                    (2007). The Experiences in Close Relationship Scale
                    (ECR)-short form.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Emotion Regulation
              </h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>DERS (Difficulties in Emotion Regulation Scale):</strong>{" "}
                  Comprehensive measure of emotion dysregulation.
                  <br />
                  <span className="text-sm text-gray-500">
                    Gratz, K. L., & Roemer, L. (2004). Multidimensional
                    assessment of emotion regulation and dysregulation.
                  </span>
                </li>
                <li>
                  <strong>PANAS (Positive and Negative Affect Schedule):</strong>{" "}
                  Measures baseline positive and negative affect.
                  <br />
                  <span className="text-sm text-gray-500">
                    Watson, D., Clark, L. A., & Tellegen, A. (1988). Development
                    and validation of brief measures of positive and negative
                    affect.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Communication & Conflict
              </h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Thomas-Kilmann Conflict Mode Instrument:</strong>{" "}
                  Five conflict-handling styles.
                  <br />
                  <span className="text-sm text-gray-500">
                    Thomas, K. W., & Kilmann, R. H. (1974). Thomas-Kilmann
                    Conflict Mode Instrument.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Coping</h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Brief COPE:</strong> Shortened coping inventory
                  measuring 14 strategies.
                  <br />
                  <span className="text-sm text-gray-500">
                    Carver, C. S. (1997). You want to measure coping but your
                    protocol's too long: Consider the Brief COPE.
                  </span>
                </li>
                <li>
                  <strong>CISS (Coping Inventory for Stressful Situations):</strong>{" "}
                  Task-oriented, emotion-oriented, and avoidance-oriented coping.
                  <br />
                  <span className="text-sm text-gray-500">
                    Endler, N. S., & Parker, J. D. A. (1990). Multidimensional
                    assessment of coping.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Values</h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Schwartz Portrait Values Questionnaire (PVQ):</strong>{" "}
                  Measures 10 universal values.
                  <br />
                  <span className="text-sm text-gray-500">
                    Schwartz, S. H. (2003). A proposal for measuring value
                    orientations across nations.
                  </span>
                </li>
                <li>
                  <strong>Moral Foundations Theory:</strong> Five moral
                  foundations (care, fairness, loyalty, authority, sanctity).
                  <br />
                  <span className="text-sm text-gray-500">
                    Haidt, J., & Graham, J. (2007). When morality opposes justice.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Cognitive Patterns
              </h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Self-Compassion Scale (SCS):</strong> Measures
                  self-kindness, common humanity, and mindfulness.
                  <br />
                  <span className="text-sm text-gray-500">
                    Neff, K. D. (2003). Development and validation of a scale to
                    measure self-compassion.
                  </span>
                </li>
                <li>
                  <strong>Rejection Sensitivity Questionnaire (RSQ):</strong>{" "}
                  Anxious expectation of rejection.
                  <br />
                  <span className="text-sm text-gray-500">
                    Downey, G., & Feldman, S. I. (1996). Implications of rejection
                    sensitivity for intimate relationships.
                  </span>
                </li>
                <li>
                  <strong>Intolerance of Uncertainty Scale (IUS):</strong> How
                  people respond to uncertainty.
                  <br />
                  <span className="text-sm text-gray-500">
                    Carleton, R. N., Norton, M. A., & Asmundson, G. J. (2007).
                    Fearing the unknown: A short version of the Intolerance of
                    Uncertainty Scale.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Work Style</h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Holland RIASEC Model:</strong> Six vocational interest
                  types (Realistic, Investigative, Artistic, Social, Enterprising,
                  Conventional).
                  <br />
                  <span className="text-sm text-gray-500">
                    Holland, J. L. (1997). Making vocational choices: A theory of
                    vocational personalities and work environments.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">Wellbeing</h2>
              <ul className="mt-4 space-y-3 text-gray-700">
                <li>
                  <strong>Brief Resilience Scale (BRS):</strong> Measures ability
                  to bounce back from stress.
                  <br />
                  <span className="text-sm text-gray-500">
                    Smith, B. W., et al. (2008). The brief resilience scale.
                  </span>
                </li>
                <li>
                  <strong>UCLA Loneliness Scale:</strong> Measures subjective
                  feelings of loneliness.
                  <br />
                  <span className="text-sm text-gray-500">
                    Russell, D. W. (1996). UCLA Loneliness Scale (Version 3).
                  </span>
                </li>
              </ul>
            </section>

            <section className="rounded-lg bg-blue-50 p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Important Note
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                This assessment uses original items inspired by these frameworks,
                NOT exact copies of proprietary questionnaires. We've written
                "proxy items" that map to validated constructs while respecting
                intellectual property.
              </p>
              <p className="mt-2 text-sm text-gray-700">
                This tool has not undergone formal validation studies. Results
                should be interpreted as educational, not clinical.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
