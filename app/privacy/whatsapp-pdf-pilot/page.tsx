import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "WhatsApp PDF Pilot Privacy Policy — Bharat Paints",
  description: "Privacy policy and data deletion instructions for the Bharat Paints WhatsApp PDF Pilot.",
};

export default function WhatsAppPdfPilotPrivacyPage() {
  return (
    <article className="container mx-auto max-w-3xl space-y-8 px-4 py-16 text-body leading-relaxed text-gray-700 md:px-6 md:py-24">
      <Link href="/privacy" className="font-semibold text-navy-900 underline underline-offset-2">
        Bharat Paints Privacy Policy
      </Link>
      <header className="border-b border-gray-200 pb-6">
        <p className="font-semibold text-navy-900">Bharat Paints · Karnal, Haryana, India</p>
        <h1 className="my-3 text-display-lg font-bold text-navy-900">WhatsApp PDF Pilot Privacy Policy</h1>
        <p className="text-sm text-gray-600">Last updated 10 November 2026</p>
        <p className="mt-3">Bharat Paints operates the Bharat Paints PDF Pilot to test document delivery through WhatsApp. This notice describes how we handle personal information when you take part in the pilot.</p>
      </header>

      <section aria-labelledby="scope">
        <h2 id="scope" className="mb-3 text-display-sm font-bold text-navy-900">Who can use the pilot</h2>
        <p>The pilot is restricted to a designated, verified test number. It can return a sample PDF containing test text or a PDF that the operator has placed in the local outbox. When the authorized user requests a named file, the agent sends that file to the configured recipient through WhatsApp. The pilot does not yet retrieve documents automatically from Tally.</p>
      </section>

      <section aria-labelledby="collection">
        <h2 id="collection" className="mb-3 text-display-sm font-bold text-navy-900">Information we receive and why</h2>
        <ul className="ml-5 list-disc space-y-2">
          <li><strong>WhatsApp phone number.</strong> We use it to verify that the sender is allowed to use the pilot and to deliver the requested PDF to the designated recipient.</li>
          <li><strong>Incoming message and technical identifiers.</strong> WhatsApp may include the message text, sender number, message ID, business phone number ID, and related delivery or event details in the webhook. The pilot checks the sender and test command, uses the message ID to prevent duplicate replies, and uses the outcome of the Meta API request to troubleshoot sending failures.</li>
          <li><strong>Selected PDF files.</strong> If the operator places a downloaded PDF in the outbox, the agent reads the named file after an authorized request and uploads it to Meta for delivery. These files may contain names, invoice details, account transactions, balances, or other information supplied by the operator. The operator should provide only files they are authorized to share with the designated recipient.</li>
          <li><strong>Privacy requests.</strong> If you contact us about your information, we use the contact details and information you provide to verify and respond to the request.</li>
        </ul>
        <p className="mt-3">We use pilot information for testing, operating, securing, and troubleshooting this service. We do not sell pilot information or use it for advertising or marketing.</p>
      </section>

      <section aria-labelledby="providers">
        <h2 id="providers" className="mb-3 text-display-sm font-bold text-navy-900">Service providers and disclosures</h2>
        <p>Meta and WhatsApp operate the WhatsApp Business Platform and process the messages, phone numbers, technical information, and requested PDFs needed for delivery. During the pilot, Cloudflare Tunnel carries HTTPS webhook traffic to the Bharat Paints desktop. These providers handle information under their own terms and privacy policies.</p>
        <p className="mt-3">We may disclose information if required by applicable law or a valid legal request.</p>
        <p className="mt-3"><a className="break-words underline underline-offset-2" href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp Privacy Policy</a> · <a className="break-words underline underline-offset-2" href="https://www.cloudflare.com/privacypolicy/">Cloudflare Privacy Policy</a></p>
      </section>

      <section aria-labelledby="retention">
        <h2 id="retention" className="mb-3 text-display-sm font-bold text-navy-900">Storage, retention, and safeguards</h2>
        <p>The desktop keeps the designated test number in its local configuration. For accepted commands, the pilot stores a hashed message ID locally to avoid sending duplicate replies. The pilot does not store copies of incoming WhatsApp messages or synthetic test PDFs on the desktop. Downloaded PDFs placed in the outbox remain there until the operator removes them. The send operation reads the selected file and uploads it without creating another local copy. Console messages record delivery outcomes without including the message text.</p>
        <p className="mt-3">We keep the pilot configuration and duplicate-prevention records while needed to run or troubleshoot the service. The operator should remove outbox PDFs after they are no longer needed. We remove records we control when they are no longer needed, subject to applicable legal or security needs. Copies in WhatsApp chats and records held by service providers are subject to their own controls and retention practices.</p>
        <p className="mt-3">The pilot uses HTTPS for the webhook, checks Meta’s webhook signature, limits replies to the authorized number, restricts file selection to the designated outbox, and keeps integration credentials in local configuration.</p>
      </section>

      <section aria-labelledby="data-deletion">
        <h2 id="data-deletion" className="mb-3 text-display-sm font-bold text-navy-900">Access, correction, and deletion requests</h2>
        <p>Email <a className="break-words underline underline-offset-2" href="mailto:bharatpaints@gmail.com?subject=WhatsApp%20PDF%20Pilot%20privacy%20request">bharatpaints@gmail.com</a> to ask about, correct, or request deletion of personal information held by Bharat Paints for this pilot, or to request removal from the pilot. Include the WhatsApp number used for the test and briefly describe your request. Please do not send passwords, verification codes, or accounting documents.</p>
        <p className="mt-3">We may verify that the request comes from the person associated with the number. We will respond and remove information we control when appropriate, subject to applicable retention requirements. You can manage copies of messages on your device through WhatsApp.</p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact" className="mb-3 text-display-sm font-bold text-navy-900">Contact Bharat Paints</h2>
        <address className="not-italic">
          Bharat Paints<br />
          SCO 30, Railway Road, Karnal 132001, Haryana, India<br />
          <a className="break-words underline underline-offset-2" href="mailto:bharatpaints@gmail.com">bharatpaints@gmail.com</a><br />
          <a className="break-words underline underline-offset-2" href="tel:+919355860009">+91 93558 60009</a>
        </address>
      </section>
    </article>
  );
}
