// ════════════════════════════════════════════════════════════════════════════
// Commerce Helper — Legal Pages
//
// AdSense-approval compliance pages: Privacy Policy, Disclaimer, About Us,
// Contact Us. These are required by Google AdSense before approval and are
// also good practice for an educational platform.
// ════════════════════════════════════════════════════════════════════════════

import React from 'react';

export const PrivacyPolicy: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 text-slate-800 space-y-6">
    <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
    <p className="text-sm text-slate-500">Last Updated: December 2026</p>

    <section className="space-y-2">
      <h2 className="text-xl font-semibold">1. Information We Collect</h2>
      <p>
        At <strong>Commerce Helper</strong> (https://vidhisanhita-indian-laws.vercel.app), we respect your
        privacy. We collect minimal user data such as your study progress, saved notes, and mock-test
        performance — stored locally in your browser — only to personalize your learning experience. We do
        not require an account, and we do not collect sensitive personal information unless you voluntarily
        provide it through our contact or interactive study tools.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-semibold">2. Google AdSense & Cookies (DART Cookie)</h2>
      <p>
        We use Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies
        (including the DoubleClick DART cookie) to serve ads based on your prior visits to our website and
        other websites on the Internet.
      </p>
      <p>
        Users may opt out of personalized advertising by visiting{' '}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          Google Ads Settings
        </a>
        .
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-semibold">3. Data Security & Third-Party Links</h2>
      <p>
        We do not sell or trade your personal information. Our platform may link to official regulatory
        bodies such as ICAI (icai.org) or India Code for reference purposes. We are not responsible for the
        privacy practices of external sites.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-semibold">4. Your Choices</h2>
      <p>
        You can clear locally stored study data (progress, saved notes, test results) at any time by clearing
        your browser storage for this site. Disabling cookies in your browser will also limit ad-related data
        collection, though some features may degrade.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-xl font-semibold">5. Contact</h2>
      <p>
        Questions about this policy? Reach out via our{' '}
        <a href="#/contact" className="text-blue-600 underline">Contact Us</a> page.
      </p>
    </section>
  </div>
);

export const Disclaimer: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 text-slate-800 space-y-6">
    <h1 className="text-3xl font-bold text-slate-900">Educational & Legal Disclaimer</h1>
    <p>
      <strong>Independent Educational Platform:</strong> This platform is an independent study and reference
      tool designed for Commerce, CA, CS, CMA, and Law students. We are <strong>not officially affiliated with,
      endorsed by, or connected to</strong> the Institute of Chartered Accountants of India (ICAI) or any
      government ministry.
    </p>
    <p>
      <strong>No Legal or Financial Advice:</strong> All Bare Acts, tax calculators, AI-generated
      explanations, and study notes are provided strictly for educational and informational purposes. Always
      verify critical provisions with official Bare Acts, ICAI Study Material, and applicable Finance Acts.
    </p>
    <p>
      <strong>AI-Generated Content:</strong> Explanations produced by the AI Tutor are generated for study
      support only and must never be treated as official ICAI evaluation, official study material, or
      professional advice.
    </p>
    <p>
      <strong>Official Sources First:</strong> Where official ICAI PDFs or statutes are referenced, we link to
      the official source instead of re-hosting them, so you always study from the authoritative version.
    </p>
  </div>
);

export const AboutUs: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 text-slate-800 space-y-6">
    <h1 className="text-3xl font-bold text-slate-900">About Us</h1>
    <p>
      <strong>Commerce Helper</strong> is an all-in-one digital learning ecosystem built to simplify Indian
      Laws, Taxation, Accounting, and Professional Exam preparation. Our mission is to provide structured
      notes, chapter-wise question banks, mock tests, and smart financial calculators on a single accessible
      platform.
    </p>
    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
      <p><strong>What we offer:</strong></p>
      <ul className="list-disc pl-5 space-y-1 text-sm">
        <li>Structured notes for CA Foundation, Intermediate, and Final — old &amp; new syllabus kept separate, never mixed</li>
        <li>Chapter-wise question banks, RTPs, MCQs, and previous-paper practice</li>
        <li>AI Tutor for on-demand concept explanations</li>
        <li>Mock tests with performance analytics</li>
        <li>Financial, tax, and legal reference calculators</li>
      </ul>
    </div>
    <p className="text-sm text-slate-500">
      Learn more about our data practices on our{' '}
      <a href="#/privacy-policy" className="text-blue-600 underline">Privacy Policy</a> page.
    </p>
  </div>
);

export const ContactUs: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-12 text-slate-800 space-y-6">
    <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
    <p>Have questions, feedback, or copyright inquiries? Reach out to our team:</p>
    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3">
      <p><strong>Email:</strong> support@commercehelper.in <span className="text-slate-500 text-sm">(replace with your Gmail)</span></p>
      <p><strong>Location:</strong> Uttar Pradesh, India</p>
      <p><strong>Response Time:</strong> Within 24–48 business hours</p>
    </div>
    <p className="text-sm text-slate-500">
      For legal or copyright matters, please include your name, the specific content/URL, and a brief
      description of your request.
    </p>
  </div>
);
