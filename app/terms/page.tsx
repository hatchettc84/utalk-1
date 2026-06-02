import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — UtalkWe Listen',
  description: 'Terms governing your use of UtalkWe Listen.',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-haven-void text-haven-cream py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl text-haven-cream mb-2">
          Terms of Service
        </h1>
        <p className="text-haven-sage text-sm uppercase tracking-widest mb-12">
          Last updated: 2026
        </p>

        <section className="space-y-6 text-haven-mist leading-relaxed">
          <h2 className="font-display text-2xl text-haven-cream mt-10">1. The service</h2>
          <p>
            UtalkWe Listen is a phone-based AI emotional support service. By calling our number you
            speak with Haven, our AI listening companion. Haven is <strong>not a licensed counselor
            or therapist</strong> and the service is not a substitute for professional mental health
            care or emergency services. If you are in crisis, call <strong>988</strong> or{' '}
            <strong>911</strong>.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">2. Eligibility</h2>
          <p>You must be at least 18 years old (or have a parent or guardian&apos;s consent and
            supervision) to use the service.</p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">3. Payment</h2>
          <p>
            Paid plans (Quick Call packs and Unlimited monthly subscription) are billed through
            Stripe. By purchasing, you authorize the charge as displayed at checkout. Subscriptions
            renew automatically until canceled. Refunds are at our discretion.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">4. SMS messaging</h2>
          <p>
            By continuing your first call after Haven&apos;s verbal SMS opt-in disclosure, you agree
            to receive text messages from UtalkWe Listen related to the service — including call
            follow-ups, purchase confirmations, service updates, and crisis-safety messages.{' '}
            <strong>Message frequency varies. Message and data rates may apply.</strong> Reply{' '}
            <strong>STOP</strong> to any message to opt out, or <strong>HELP</strong> for support.
            See the{' '}
            <a className="text-haven-gold underline hover:text-haven-amber" href="/sms-disclosure">
              SMS Opt-In Disclosure
            </a>{' '}
            for full details.
          </p>
          <p>
            We do not share or sell your mobile phone number, SMS opt-in data, or text messaging
            originator consent with third parties or affiliates for marketing or promotional
            purposes. <strong>The above excludes text messaging originator opt-in data and consent;
            this information will not be shared with any third parties.</strong>
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">5. Acceptable use</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Do not use the service to harass, threaten, or harm others.</li>
            <li>Do not attempt to disrupt, reverse-engineer, or abuse the service.</li>
            <li>Do not impersonate another person.</li>
          </ul>

          <h2 className="font-display text-2xl text-haven-cream mt-10">6. Recordings</h2>
          <p>
            Calls are recorded by our voice provider (Vapi) for service quality, safety review, and
            as the record of consent for SMS opt-in. See our{' '}
            <a className="text-haven-gold underline hover:text-haven-amber" href="/privacy">
              Privacy Policy
            </a>{' '}
            for how recordings are stored and used.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">7. No medical advice</h2>
          <p>
            Nothing Haven says is medical, legal, psychological, or financial advice. Conversations
            are for emotional support and reflection only. Always consult a qualified professional
            for those needs.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">8. Disclaimers</h2>
          <p>
            The service is provided &ldquo;as is&rdquo; without warranties of any kind. We do not
            guarantee continuous availability or specific outcomes.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">9. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, our total liability for any claim arising from
            the service is limited to the amount you paid us in the prior twelve months.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">10. Changes</h2>
          <p>
            We may update these Terms. Continued use of the service after changes are posted
            constitutes acceptance.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">11. Contact</h2>
          <p>
            <a className="underline" href="mailto:support@utalkwelisten.com">
              support@utalkwelisten.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
