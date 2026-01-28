import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">Svarify</div>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Logga in
            </Link>
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Kom igång gratis
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-4">
        <section className="py-20 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Svara på recensioner
            <br />
            <span className="text-indigo-600">på 30 sekunder</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Lokala företag tappar kunder varje dag de inte svarar på recensioner. 
            Vår AI skriver personliga, professionella svar på svenska – automatiskt eller med ett klick.
          </p>
          <div className="space-x-4">
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition inline-block"
            >
              Starta gratis – 5 svar ingår
            </Link>
            <Link
              href="#demo"
              className="text-indigo-600 px-8 py-4 text-lg font-semibold hover:text-indigo-800 inline-block"
            >
              Se demo →
            </Link>
          </div>
        </section>

        {/* Problem/Solution */}
        <section className="py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                53% av kunderna läser ditt svar innan de väljer
              </h2>
              <p className="text-gray-600 mb-6">
                Varje obesvarad recension är en missad chans att bygga förtroende. 
                Men vem har tid att skriva personliga svar på allt?
              </p>
              <ul className="space-y-3">
                {[
                  'Tar 5-10 minuter att skriva ett bra svar',
                  'Negativa recensioner utan svar ser illa ut',
                  'Osäker på rätt ton – låter konstlat',
                  'Glömmer svara helt i vardagsstressen',
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="text-sm text-gray-500 mb-4">Före Svarify</div>
              <div className="bg-gray-100 p-4 rounded-lg mb-4">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="ml-2 text-gray-700 font-medium">Anna L.</span>
                </div>
                <p className="text-gray-600 text-sm">
                  &quot;Fantastisk klippning! Sara var jättetrevlig.&quot;
                </p>
                <div className="mt-3 text-red-500 text-sm italic">
                  Inget svar ännu... (3 veckor)
                </div>
              </div>
              <div className="text-sm text-gray-500 mb-4">Med Svarify</div>
              <div className="bg-indigo-50 p-4 rounded-lg border-2 border-indigo-200">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="ml-2 text-gray-700 font-medium">Anna L.</span>
                </div>
                <p className="text-gray-600 text-sm">
                  &quot;Fantastisk klippning! Sara var jättetrevlig.&quot;
                </p>
                <div className="mt-3 p-3 bg-white rounded border-l-4 border-indigo-600">
                  <p className="text-gray-700 text-sm">
                    Tack så mycket Anna! 💇‍♀️ Vi är jätteglada att du trivdes hos Sara. 
                    Välkommen tillbaka – vi ser fram emot ditt nästa besök!
                  </p>
                  <div className="text-xs text-green-600 mt-2">
                    ✓ Svarat inom 30 sekunder
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Hur det fungerar
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔗',
                title: 'Koppla dina recensioner',
                description: 'Anslut Google Business och Facebook på några sekunder. Alla recensioner samlas på ett ställe.',
              },
              {
                icon: '🤖',
                title: 'AI skriver svar åt dig',
                description: 'Personliga svar som refererar till specifika detaljer. Anpassa ton och längd efter ditt varumärke.',
              },
              {
                icon: '✅',
                title: 'Godkänn med ett klick',
                description: 'Granska, redigera om du vill, och publicera. Eller låt AI posta automatiskt.',
              },
            ].map((feature, i) => (
              <div key={i} className="text-center p-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="py-16" id="pricing">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Enkel prissättning
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Gratis',
                price: '0',
                features: ['5 AI-svar/månad', '1 plats', 'Google eller Facebook'],
                cta: 'Kom igång',
                popular: false,
              },
              {
                name: 'Pro',
                price: '599',
                features: ['100 AI-svar/månad', '1 plats', 'Google + Facebook', 'Auto-post läge', 'Prioriterad support'],
                cta: 'Välj Pro',
                popular: true,
              },
              {
                name: 'Agency',
                price: '1499',
                features: ['500 AI-svar/månad', '5 platser', 'Allt i Pro', 'White-label rapporter', 'API-access'],
                cta: 'Kontakta oss',
                popular: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl ${
                  plan.popular
                    ? 'bg-indigo-600 text-white shadow-xl scale-105'
                    : 'bg-white border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="text-sm font-medium text-indigo-200 mb-2">
                    Populärast
                  </div>
                )}
                <h3 className={`text-xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.popular ? 'text-indigo-200' : 'text-gray-500'}>
                    {' '}kr/mån
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className={`mr-2 ${plan.popular ? 'text-indigo-200' : 'text-indigo-600'}`}>
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block mt-6 text-center py-3 rounded-lg font-medium transition ${
                    plan.popular
                      ? 'bg-white text-indigo-600 hover:bg-gray-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Redo att spara timmar varje vecka?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Prova gratis – inga kort krävs
          </p>
          <Link
            href="/signup"
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition inline-block"
          >
            Starta nu – helt gratis
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>© 2024 Svarify. Byggt i Sverige 🇸🇪</p>
        </div>
      </footer>
    </div>
  )
}
