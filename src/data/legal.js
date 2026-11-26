// Legal pages: Privacy Policy, Terms of Service, Security.
//
// TODO (client): these are DRAFTS written from what this website actually does (a contact form,
// a partner form, email/WhatsApp, hosting on Vercel, no analytics, no advertising cookies). Before
// launch, have a qualified lawyer review them, and check every item below:
//   - the legal entity name and address (the old footer said "Lezood Agency", the partner login
//     said "Lezood Systems Inc.")
//   - governing law and courts (drafted as Pakistan / Islamabad)
//   - that no analytics or tracking has been added since this was written
//   - that Vercel (hosting) and the form-delivery service you pick are the ones listed
//   - the "last updated" date
// Format: each section has a heading and a list of blocks; a block is a paragraph (string) or
// { list: [...] }.

export const legalUpdated = 'November 25, 2026';

export const privacy = {
  slug: 'privacy',
  title: 'Privacy Policy',
  description:
    'How Lezood collects, uses and protects personal information when you visit this website, contact us or apply to our partner program.',
  intro:
    'This policy explains what personal information Lezood ("we", "us") collects through this website, why, and the choices you have. We keep it short and specific on purpose.',
  sections: [
    {
      heading: 'Who we are',
      body: [
        'Lezood is an AI and custom software engineering studio based in Islamabad, Pakistan. For anything in this policy, write to hello@lezood.com.',
      ],
    },
    {
      heading: 'What we collect',
      body: [
        'We only collect what you choose to send us, plus a small amount of technical data that every website receives.',
        {
          list: [
            'Project inquiries (contact form): your name, work email, the service you pick and the message you write.',
            'Partner applications: your name, email, phone number, city and how you plan to refer clients.',
            'Emails and WhatsApp messages you send us, and anything you share in them.',
            'Technical data: when you visit, our hosting provider records standard server logs (IP address, browser type, pages requested, date and time) to deliver and secure the site.',
          ],
        },
        'Please do not send passwords, access keys or other secrets through the forms. We will agree a safe way to share sensitive material, under a mutual NDA, once we talk.',
      ],
    },
    {
      heading: 'How we use it',
      body: [
        {
          list: [
            'To reply to your inquiry and, if you want one, prepare a proposal.',
            'To review partner applications and run the partner program.',
            'To keep the website working, secure and free of abuse.',
            'To meet legal obligations.',
          ],
        },
        'We do not sell your personal information, and we do not use it for advertising.',
        'Where the law requires a legal basis, we rely on: steps you ask us to take before entering into an agreement, our legitimate interest in running and securing the business, and your consent where we ask for it.',
      ],
    },
    {
      heading: 'Who we share it with',
      body: [
        'Only with the service providers we need to run the website and talk to you, and only for that purpose:',
        {
          list: [
            'Our hosting provider (Vercel), which serves this website.',
            'The email or form-delivery service that passes your form submission to us.',
            'WhatsApp, if you choose to message us there (its own privacy policy applies).',
            'Professional advisers, and public authorities where we are legally required to.',
          ],
        },
      ],
    },
    {
      heading: 'Cookies and analytics',
      body: [
        'At the time of writing this website does not use advertising cookies, third-party analytics or tracking pixels, and it loads its fonts from our own server. If that changes, we will update this page first.',
      ],
    },
    {
      heading: 'International transfers',
      body: [
        'We work from Pakistan, and our providers may process data in other countries, including the United States and the European Union. We choose providers with reasonable safeguards for the data they handle.',
      ],
    },
    {
      heading: 'How long we keep it',
      body: [
        'We keep inquiries and partner applications for as long as they are needed to answer you, to work together, and to meet legal or accounting requirements. You can ask us to delete yours at any time, and we will unless the law requires us to keep it.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'Depending on where you live, you can ask us to access, correct or delete your personal information, to restrict or object to how we use it, and to withdraw consent you gave. Email hello@lezood.com and we will answer within a reasonable time. If you are unhappy with our answer, you can complain to your local data-protection authority.',
      ],
    },
    {
      heading: 'Security',
      body: [
        'We use reasonable technical and organisational measures to protect personal information. No method of transmission or storage is completely secure, so we cannot promise absolute security. See our Security page for how we work.',
      ],
    },
    {
      heading: 'Children',
      body: [
        'This website is for businesses and is not directed at children. We do not knowingly collect personal information from anyone under 16.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'We will post any change here and update the date at the top. Material changes will be easy to spot.',
      ],
    },
  ],
};

export const terms = {
  slug: 'terms',
  title: 'Terms of Service',
  description:
    'The terms for using the Lezood website and how our engineering engagements and partner program are governed.',
  intro:
    'These terms cover your use of this website. Project work and the partner program are governed by their own written agreements, as explained below.',
  sections: [
    {
      heading: 'Using this website',
      body: [
        'You may browse this website and contact us through it for lawful business purposes. Do not misuse it: no attempts to break, overload or gain unauthorised access to it, and no sending of unlawful or harmful content.',
      ],
    },
    {
      heading: 'Our services',
      body: [
        'Information on this website describes what we do and is not an offer. Every engagement starts with a written proposal, and work begins under a written agreement (a statement of work, a master agreement, or both) that sets out scope, price, timeline, acceptance, payment and support. If that agreement and these terms disagree, the agreement wins.',
      ],
    },
    {
      heading: 'Intellectual property',
      body: [
        'The content of this website (text, design, code, graphics and the Lezood name and logo) belongs to Lezood or its licensors. You may not copy or reuse it without our written permission, except for normal browsing and sharing links.',
        'Ownership of the software we build for you is set out in your written agreement. Our standard position is that you own the code and intellectual property created for you, once the agreed fees are paid, apart from third-party and open-source components, which stay under their own licences.',
      ],
    },
    {
      heading: 'Confidentiality',
      body: [
        'We sign a mutual NDA before you share confidential information about your project. Until one is in place, please keep what you send through the website or email general.',
      ],
    },
    {
      heading: 'Partner program',
      body: [
        'Applying to be a partner does not guarantee acceptance. Accepted partners are bound by a partner agreement that sets the commission rate (which depends on the engagement), when commissions are earned and how they are paid. Any commission figures shown on this website are indicative.',
      ],
    },
    {
      heading: 'Portfolio and third-party links',
      body: [
        'Project descriptions and screenshots show work we have done and are provided for information. Links to other websites are provided for convenience, and we are not responsible for their content or practices.',
      ],
    },
    {
      heading: 'No warranty',
      body: [
        'We work to keep this website accurate and available, but it is provided "as is". We do not promise it will always be error-free, secure or uninterrupted.',
      ],
    },
    {
      heading: 'Limitation of liability',
      body: [
        'To the extent the law allows, Lezood is not liable for indirect or consequential loss, or loss of profit, data or business, arising from your use of this website. Nothing here limits liability that cannot be limited by law. Liability for project work is governed by your written agreement.',
      ],
    },
    {
      heading: 'Governing law',
      body: [
        'These terms are governed by the laws of Pakistan, and the courts of Islamabad have jurisdiction, unless a written agreement between us says otherwise.',
      ],
    },
    {
      heading: 'Changes',
      body: [
        'We may update these terms. The version on this page, with the date at the top, is the current one. Continued use of the website means you accept the update.',
      ],
    },
    {
      heading: 'Contact',
      body: ['Questions about these terms: hello@lezood.com.'],
    },
  ],
};

export const security = {
  slug: 'security',
  title: 'Security',
  description:
    'How Lezood protects client work, code and data, how this website is run, and how to report a security issue.',
  intro:
    'Security is part of how we build, not an add-on. This page explains how we handle your work and what to do if you find a problem.',
  sections: [
    {
      heading: 'How we protect your work',
      body: [
        {
          list: [
            'A mutual NDA before you share anything confidential.',
            'Code lives in repositories in your own accounts, so you control access from day one and are never locked in.',
            'Engineers work in a security-minded way: input validation, authentication and authorisation designed in, and OWASP guidance followed.',
            'Automated pipelines (CI/CD) with tests and security scanning, so regressions are caught before release.',
            'For regulated projects, such as healthcare, we design for the requirements that apply (for example HIPAA-style handling of patient data) from the start, and agree them in writing.',
          ],
        },
        'The exact controls for a project depend on its risk and are agreed in the proposal. We do not claim certifications we do not hold.',
      ],
    },
    {
      heading: 'About this website',
      body: [
        {
          list: [
            'The site is served over HTTPS from our hosting provider (Vercel).',
            'It loads no third-party trackers or advertising scripts, and its fonts are served from our own server.',
            'The forms check what you send on the server and include a spam trap. Submissions are passed on only to us.',
          ],
        },
        'See our Privacy Policy for what we collect and why.',
      ],
    },
    {
      heading: 'Reporting a vulnerability',
      body: [
        'If you believe you have found a security issue on this website or in something we built, please email hello@lezood.com with the details and steps to reproduce it. We will acknowledge your report, look into it promptly and keep you informed.',
        'Please give us reasonable time to fix the issue before sharing it publicly, do not access or change data that is not yours, and do not disrupt the service while testing.',
      ],
    },
  ],
};
