import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — UtalkWe Listen',
  description: 'How UtalkWe Listen collects, uses, and protects your information.',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-haven-void text-haven-cream py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl text-haven-cream mb-2">Privacy Policy</h1>
        <p className="text-haven-sage text-sm uppercase tracking-widest mb-12">
          Last updated: 2026
        </p>

        <section className="space-y-6 text-haven-mist leading-relaxed">
          <p>
            UtalkWe Listen (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides a phone-based emotional
            support service powered by an AI voice companion named Haven. This Privacy Policy
            explains what we collect, how we use it, and your choices.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Information we collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Phone number:</strong> the number you call from, used to recognize you on
              return calls and to send service-related SMS.
            </li>
            <li>
              <strong>Name and preferences:</strong> if you share these on a call (such as your name
              or guidance preference), we store them to personalize future calls.
            </li>
            <li>
              <strong>Call recordings and transcripts:</strong> recorded by our voice provider
              (Vapi) for service quality, safety review, and as the record of consent for SMS
              opt-in.
            </li>
            <li>
              <strong>Conversation summaries:</strong> short summaries we generate to help Haven
              remember you across calls.
            </li>
            <li>
              <strong>Payment information:</strong> handled by Stripe. We never see or store your
              full card number.
            </li>
            <li>
              <strong>SMS delivery logs:</strong> records of messages sent to you, retained for
              compliance and troubleshooting.
            </li>
          </ul>

          <h2 className="font-display text-2xl text-haven-cream mt-10">How we use it</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To operate and personalize the calling and SMS service.</li>
            <li>To process payments and manage subscriptions.</li>
            <li>To detect and respond to crisis situations with appropriate resources.</li>
            <li>To improve safety, quality, and reliability.</li>
            <li>To comply with applicable law.</li>
          </ul>

          <h2 className="font-display text-2xl text-haven-cream mt-10">SMS messaging</h2>
          <p>
            You opt in to SMS by continuing your first call to UtalkWe Listen after Haven&apos;s
            verbal SMS disclosure. See our{' '}
            <a className="text-haven-gold underline hover:text-haven-amber" href="/sms-disclosure">
              SMS Opt-In Disclosure
            </a>{' '}
            for the full script and details. Reply <strong>STOP</strong> to any message to opt out;
            reply <strong>HELP</strong> for support. Message and data rates may apply.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">
            Data sharing and SMS consent
          </h2>
          <p>
            We do not sell or share your mobile phone number, SMS opt-in data, or text messaging
            originator consent with third parties or affiliates for marketing or promotional
            purposes. Mobile information may be shared only with service providers that assist in
            delivering our services — including Twilio (SMS delivery), Vapi (voice calls), Supabase
            (data storage), Stripe (payments), Anthropic and OpenAI (AI models). Each is bound by
            its own privacy and security commitments.
          </p>
          <p>
            <strong>
              The above excludes text messaging originator opt-in data and consent; this information
              will not be shared with any third parties.
            </strong>
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Your choices</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Reply <strong>STOP</strong> to any SMS to stop receiving texts.</li>
            <li>
              Email{' '}
              <a className="underline" href="mailto:support@utalkwelisten.com">
                support@utalkwelisten.com
              </a>{' '}
              to request access, correction, or deletion of your information.
            </li>
            <li>You may stop calling at any time. We do not initiate outbound calls.</li>
          </ul>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Crisis situations</h2>
          <p>
            UtalkWe Listen is not a substitute for professional mental health care or emergency
            services. If you are in crisis, call <strong>988</strong> (US Suicide &amp; Crisis
            Lifeline) or <strong>911</strong>. When our system detects a crisis on a call, we will
            send a follow-up SMS with crisis resources for safety, regardless of opt-in status.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Children</h2>
          <p>The service is not directed to children under 13 and we do not knowingly collect
            their information.</p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Changes</h2>
          <p>
            We may update this Privacy Policy. Material changes will be reflected by updating the
            &ldquo;Last updated&rdquo; date above.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Contact</h2>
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
