import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SMS Opt-In Disclosure — UtalkWe Listen',
  description:
    'How callers opt in to receive text messages from UtalkWe Listen, what messages are sent, and how to opt out.',
  robots: { index: true, follow: true },
};

export default function SmsDisclosurePage() {
  return (
    <main className="min-h-screen bg-haven-void text-haven-cream py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl text-haven-cream mb-2">
          SMS Opt-In Disclosure
        </h1>
        <p className="text-haven-sage text-sm uppercase tracking-widest mb-12">
          For Twilio Toll-Free Verification and consumer transparency
        </p>

        <section className="space-y-6 text-haven-mist leading-relaxed">
          <h2 className="font-display text-2xl text-haven-cream mt-10">How callers opt in</h2>
          <p>
            UtalkWe Listen operates a phone-based emotional support service. New callers dial our
            toll-free number (+1-888-976-6602) and are connected to <em>Haven</em>, our AI listening
            companion. At the start of every new caller&apos;s first call, Haven speaks the following
            verbal disclosure aloud, before the conversation begins:
          </p>

          <blockquote className="border-l-4 border-haven-gold bg-haven-forest/40 p-6 my-6 italic text-haven-cream">
            &ldquo;Welcome to UtalkWe Listen. I&apos;m Haven — an AI guidance service, not a licensed
            counselor. <strong className="not-italic text-haven-gold">By continuing this call, you
            agree to receive text messages from UtalkWe Listen at this number — including a short
            follow-up after our call and occasional service updates. Message frequency varies.
            Message and data rates may apply. Text STOP at any time to opt out, or HELP for
            help.</strong> I&apos;m here to listen. Before we get started — what&apos;s your name?&rdquo;
          </blockquote>

          <p>
            By continuing the call after this disclosure, the caller provides verbal consent. Every
            call is recorded by our voice provider (Vapi) and the recording is retained as the
            auditable record of consent.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">What messages we send</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Post-call follow-up:</strong> one SMS sent shortly after a call ends, thanking
              the caller and (when requested) summarizing a few reflection points from the
              conversation.
            </li>
            <li>
              <strong>Purchase confirmation:</strong> a transactional SMS after a successful Stripe
              purchase, confirming minutes credited or subscription activation.
            </li>
            <li>
              <strong>Service updates:</strong> occasional notices about plan status, balance, or
              important changes to the service.
            </li>
            <li>
              <strong>Daily affirmation (opt-in only, paid subscribers):</strong> one short morning
              affirmation per day, sent only after a separate explicit opt-in on a call.
            </li>
            <li>
              <strong>Crisis safety SMS:</strong> when a conversation triggers our crisis protocol,
              one SMS with crisis resources (988 hotline, text line). This is sent for safety
              regardless of consent and cannot be opted out.
            </li>
          </ul>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Message frequency</h2>
          <p>
            Approximately one message per call. Typical callers receive 1–3 SMS per week. We do not
            send marketing blasts, bulk sends, or scheduled drip campaigns.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">How to opt out</h2>
          <p>
            Reply <strong>STOP</strong> (or STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT) to any message
            and we will stop texting you immediately. Reply <strong>HELP</strong> for support
            information. Message and data rates may apply.
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Data sharing</h2>
          <p>
            We do not share or sell mobile phone numbers, SMS opt-in data, or text messaging
            originator consent with third parties or affiliates for marketing or promotional
            purposes. Mobile information may be shared only with service providers (such as Twilio,
            our SMS carrier; Vapi, our voice provider; Supabase, our database; and Stripe, our
            payment processor) that assist in delivering our services.
          </p>
          <p>
            <strong>
              The above excludes text messaging originator opt-in data and consent; this information
              will not be shared with any third parties.
            </strong>
          </p>

          <h2 className="font-display text-2xl text-haven-cream mt-10">Privacy and Terms</h2>
          <p>
            See our{' '}
            <a className="text-haven-gold underline hover:text-haven-amber" href="/privacy">
              Privacy Policy
            </a>{' '}
            and{' '}
            <a className="text-haven-gold underline hover:text-haven-amber" href="/terms">
              Terms of Service
            </a>{' '}
            for full details.
          </p>

          <p className="text-haven-sage text-sm mt-12">
            Contact: <a className="underline" href="mailto:support@utalkwelisten.com">support@utalkwelisten.com</a>
          </p>
        </section>
      </div>
    </main>
  );
}
