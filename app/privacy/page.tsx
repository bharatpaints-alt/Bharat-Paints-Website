import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Bharat Paints",
};

export default function PrivacyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-display-lg font-bold text-navy-900 mb-8">
          Privacy Policy
        </h1>

        <p className="mb-8 text-body text-gray-700">
          For information about the WhatsApp test service, see the{" "}
          <Link href="/privacy/whatsapp-pdf-pilot" className="font-semibold text-navy-900 underline underline-offset-2">
            WhatsApp PDF Pilot Privacy Policy
          </Link>
          .
        </p>

        <div className="prose prose-lg max-w-none space-y-6 text-body text-gray-700">
          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you contact us through our website or in person, we may collect:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your name, phone number, and email address</li>
              <li>Your location and property details</li>
              <li>Project requirements and preferences</li>
              <li>Your preferred contact method and enquiry follow-up status</li>
            </ul>
          </div>

          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Respond to your enquiries and provide quotes</li>
              <li>Record enquiry details in our restricted-access employee ERP and associated Google Sheets so our team can follow up</li>
              <li>Deliver paint products and services</li>
              <li>Send you updates about promotions (with your consent)</li>
              <li>Improve our services and website</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              3. Data Security
            </h2>
            <p>
              We limit enquiry records to authorised Bharat Paints personnel. Our website and internal tools use service providers for hosting and data storage. We do not sell customer enquiry information. While no online system is risk-free, we take reasonable steps to protect personal information.
            </p>
          </div>

          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              4. WhatsApp and Enquiry Follow-up
            </h2>
            <p>
              If you choose to continue through WhatsApp, your message is handled by WhatsApp under its own privacy terms. Submitting a quote request lets our team contact you about that project. It does not automatically subscribe you to promotional messages.
            </p>
          </div>
          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              5. Cookies
            </h2>
            <p>
              Our website uses cookies to improve your experience. You can control cookie settings in your browser.
            </p>
          </div>

          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              6. Your Rights
            </h2>
            <p>
              You have the right to access, correct, or delete your personal information. Contact us at +91 93558 60009 to exercise these rights.
            </p>
          </div>

          <div>
            <h2 className="text-display-sm font-bold text-navy-900 mb-3">
              7. Contact Us
            </h2>
            <p>
              For privacy-related questions, please contact us at:
            </p>
            <p>
              <strong>Bharat Paints</strong><br/>
              SCO 30, Railway Road, Karnal 132001<br/>
              Phone: +91 93558 60009<br/>
              Email: bharatpaints@gmail.com
            </p>
          </div>

          <p className="text-xs text-gray-600 pt-8 border-t border-gray-300 mt-8">
            Last updated: 22 December 2026
          </p>
        </div>
      </div>
    </div>
  );
}
