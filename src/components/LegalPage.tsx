import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Footer } from "./Footer";
import {
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_NUMBER,
  OFFICIAL_WEBSITE,
} from "../config/contactLinks";

type LegalPageType = "privacy" | "terms";

type LegalSection = {
  title: string;
  paragraphs: React.ReactNode[];
};

const LAST_UPDATED = "December 9, 2026";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      <>
        This Privacy Policy explains how SPLANJOX handles information when you
        visit this website or contact us about our services. It applies to
        information submitted through the website contact form and to
        information you choose to share through the contact links on this site.
      </>,
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: [
      <>
        If you submit the contact form, the website requests your name, email
        address, project type, and message. The server also records the time of
        submission and the IP address associated with the request. The server
        uses the request IP address for rate limiting.
      </>,
      <>
        If you contact us directly by email, phone, WhatsApp, or LinkedIn, we
        receive the information you choose to provide through that service.
        Browsers and hosting infrastructure may also process technical
        connection information when this website is accessed.
      </>,
    ],
  },
  {
    title: "How We Use Information",
    paragraphs: [
      <>
        We use contact details and inquiry content to review and respond to
        project enquiries, communicate with you, and maintain the inquiry
        record on the website server. Request IP addresses are used by the
        server's rate-limiting control.
      </>,
    ],
  },
  {
    title: "Information Sharing",
    paragraphs: [
      <>
        Contact form submissions are stored on the website server. If email
        forwarding is configured for the site, inquiry details are also sent
        through Resend to the SPLANJOX contact email; otherwise, the inquiry is
        stored on the server without that automated forwarding. Email,
        messaging, and social platforms you choose to use process information
        under their own terms and privacy policies.
      </>,
      <>
        This policy does not state that information is sold or shared for
        advertising. We may disclose information if required to comply with
        applicable law.
      </>,
    ],
  },
  {
    title: "Cookies and Analytics",
    paragraphs: [
      <>
        The website application does not currently set cookies or include an
        analytics tool. The website loads fonts from Google Fonts, which may
        receive technical request information from your browser. Your browser
        or hosting provider may handle technical data independently.
      </>,
    ],
  },
  {
    title: "Data Security",
    paragraphs: [
      <>
        Information sent through the website is transmitted between your
        browser and the website server. No method of transmission or storage is
        guaranteed to be completely secure; please avoid sending passwords,
        payment card details, or other sensitive information through the
        enquiry form.
      </>,
    ],
  },
  {
    title: "Data Retention",
    paragraphs: [
      <>
        Contact form inquiries are retained in a server-side record. The
        website does not currently apply a published automatic deletion
        period, so records may remain until they are removed from the server.
        You may contact us to ask about an inquiry you submitted.
      </>,
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      <>
        This website loads fonts from Google Fonts. Contact form email
        forwarding may use Resend when that feature is configured. Links may
        take you to email, telephone, WhatsApp, or LinkedIn services. These
        providers have their own privacy terms, and their handling of
        information is governed by those terms.
      </>,
    ],
  },
  {
    title: "Privacy Enquiries",
    paragraphs: [
      <>
        For questions about this policy or information you sent directly to
        SPLANJOX, contact us using the details below. For information handled
        by a third-party service, you may also need to contact that provider.
      </>,
    ],
  },
  {
    title: "Contact Information",
    paragraphs: [
      <>
        Email:{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={`mailto:${OFFICIAL_EMAIL}`}
        >
          {OFFICIAL_EMAIL}
        </a>
      </>,
      <>
        Phone:{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={`tel:+${OFFICIAL_PHONE_NUMBER}`}
        >
          {OFFICIAL_PHONE_DISPLAY}
        </a>
      </>,
      <>
        Website:{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={OFFICIAL_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
        >
          splanjox.com
        </a>
      </>,
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      <>
        These Terms &amp; Conditions apply to your use of the SPLANJOX website.
        The website provides information about SPLANJOX and its digital,
        software, and creative services. A separate written agreement may
        govern any services commissioned from SPLANJOX.
      </>,
    ],
  },
  {
    title: "Acceptance of Terms",
    paragraphs: [
      <>
        By accessing or using this website, you agree to these terms. If you do
        not agree, please do not use the website. These terms concern website
        use and do not replace a project agreement.
      </>,
    ],
  },
  {
    title: "Website Usage",
    paragraphs: [
      <>
        You may use the website for lawful purposes and to learn about or
        enquire into SPLANJOX services. Do not misuse the website, interfere
        with its operation, attempt unauthorized access, or submit unlawful,
        misleading, or harmful content through its forms.
      </>,
    ],
  },
  {
    title: "Services Offered",
    paragraphs: [
      <>
        The website describes services including software and application
        development, backend and API engineering, AI and automation, design,
        and technical consultation. The available services, scope, and
        suitability for a particular project are confirmed individually and
        may change over time.
      </>,
    ],
  },
  {
    title: "Project Agreements",
    paragraphs: [
      <>
        A project begins only on the basis of terms agreed between the client
        and SPLANJOX. The written project agreement or scope of work should
        define the deliverables, responsibilities, schedule, acceptance
        criteria, and any other project-specific conditions. If these website
        terms conflict with a signed project agreement, that agreement governs
        the project to the extent of the conflict.
      </>,
    ],
  },
  {
    title: "Pricing and Payments",
    paragraphs: [
      <>
        Prices, payment schedules, taxes, and any expenses are confirmed in a
        proposal or project agreement. No price or payment obligation is
        created merely by viewing this website or sending an enquiry.
      </>,
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      <>
        Unless otherwise stated, website text, branding, graphics, and other
        materials are owned by or used with permission by SPLANJOX and may not
        be copied, republished, or commercially used without permission or
        another legal basis. Ownership and permitted use of project-specific
        deliverables are determined by the applicable written project
        agreement.
      </>,
    ],
  },
  {
    title: "User Responsibilities",
    paragraphs: [
      <>
        You are responsible for the accuracy of information you submit and for
        having the right to share any content included in your enquiry. Do not
        send confidential or sensitive information through the website form
        unless you have first agreed with SPLANJOX on an appropriate way to
        share it.
      </>,
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      <>
        The website may link to or use third-party services. Those services are
        operated independently and are subject to their own terms and
        policies. SPLANJOX does not control their availability or content.
      </>,
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      <>
        Website information is provided for general information and may not
        always be complete or current. To the extent permitted by applicable
        law, SPLANJOX is not responsible for loss arising solely from
        reliance on website information or temporary unavailability of the
        website. This section does not limit liability where such a limitation
        is not permitted by law or override terms in a project agreement.
      </>,
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      <>
        These website terms are governed by the laws of Sri Lanka, without
        limiting any mandatory protections or rights that apply to you under
        applicable law. Any project agreement may set out additional
        project-specific dispute terms.
      </>,
    ],
  },
  {
    title: "Changes to Terms",
    paragraphs: [
      <>
        SPLANJOX may update these terms by publishing a revised version on this
        page. The Last Updated date indicates when this page was most recently
        revised. Continued use of the website after an update means you use it
        subject to the revised terms.
      </>,
    ],
  },
  {
    title: "Contact Information",
    paragraphs: [
      <>
        Questions about these terms or a project enquiry can be sent to{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={`mailto:${OFFICIAL_EMAIL}`}
        >
          {OFFICIAL_EMAIL}
        </a>
        .
      </>,
      <>
        Phone:{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={`tel:+${OFFICIAL_PHONE_NUMBER}`}
        >
          {OFFICIAL_PHONE_DISPLAY}
        </a>
      </>,
      <>
        Website:{" "}
        <a
          className="text-[#2563EB] font-medium hover:underline break-all"
          href={OFFICIAL_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
        >
          splanjox.com
        </a>
      </>,
    ],
  },
];

function updateMetadata(title: string, description: string, canonical: string) {
  document.title = title;

  let descriptionMeta = document.head.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (!descriptionMeta) {
    descriptionMeta = document.createElement("meta");
    descriptionMeta.name = "description";
    document.head.appendChild(descriptionMeta);
  }
  descriptionMeta.content = description;

  let canonicalLink = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonical;
}

export const LegalPage: React.FC<{ type: LegalPageType }> = ({ type }) => {
  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";
  const description = isPrivacy
    ? "Read the SPLANJOX Privacy Policy to understand what information the website collects and how enquiries are handled."
    : "Read the SPLANJOX Terms & Conditions for the rules governing website use and project engagements.";
  const path = isPrivacy ? "/privacy-policy" : "/terms-and-conditions";
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  useEffect(() => {
    const previousTitle = document.title;
    const previousDescription = document.head.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )?.content;
    const previousCanonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )?.href;

    updateMetadata(
      `${title} | SPLANJOX`,
      description,
      `https://splanjox.com${path}`,
    );

    return () => {
      document.title = previousTitle;
      const descriptionMeta = document.head.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (descriptionMeta && previousDescription !== undefined) {
        descriptionMeta.content = previousDescription;
      }
      const canonicalLink = document.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );
      if (canonicalLink && previousCanonical !== undefined) {
        canonicalLink.href = previousCanonical;
      }
    };
  }, [description, path, title]);

  return (
    <div className="min-h-screen bg-white text-[#080F1C] flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="/" className="inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]">
            <img
              src="/assets/aistudio/Name.png"
              alt="SPLANJOX"
              className="h-8 w-auto max-w-[180px] object-contain"
            />
          </a>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </a>
        </div>
      </header>

      <main className="flex-grow">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] mb-3">
              SPLANJOX · Legal
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080F1C]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#64748B]">
              {isPrivacy
                ? "This page explains how information is handled when you browse the SPLANJOX website or get in touch with us."
                : "These terms explain the conditions that apply when you use the SPLANJOX website and how separate project agreements relate to it."}
            </p>
            <p className="mt-4 text-sm text-[#64748B]">
              Last Updated: {LAST_UPDATED}
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {sections.map((section, index) => (
              <section key={section.title} className="py-6 sm:py-7">
                <h2 className="text-lg sm:text-xl font-bold text-[#080F1C]">
                  <span className="mr-2 text-[#2563EB]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base leading-7 text-[#475569]">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};
