import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { COMPANY } from "@/data/companyInfo";

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description={`How ${COMPANY.legalName} collects, uses and protects information you share with us.`}
      intro={`This Privacy Policy explains how ${COMPANY.legalName} ("we", "us", "our") collects, uses, and safeguards information when you visit ${COMPANY.url} or engage our services.`}
      sections={[
        {
          heading: "1. Information we collect",
          paragraphs: [
            "We collect information you provide directly through our contact and quote forms, including your name, email, phone number, company, service of interest, budget range, and project details.",
            "We also collect non-personal usage data through standard analytics cookies, such as pages visited, referrer, device type, and approximate location.",
          ],
        },
        {
          heading: "2. How we use your information",
          bullets: [
            "Respond to your enquiries and provide requested services.",
            "Send you proposals, contracts, and project communications.",
            "Improve our website, content, and service delivery.",
            "Comply with legal and regulatory obligations.",
          ],
        },
        {
          heading: "3. Sharing & disclosure",
          paragraphs: [
            "We do not sell or rent your personal information. We share data only with trusted service providers (such as email and analytics platforms) under confidentiality obligations, and only as required to deliver the services you request.",
          ],
        },
        {
          heading: "4. Data retention",
          paragraphs: [
            "We retain enquiry data for as long as necessary to fulfil the purposes described above, or as required by applicable law. You can request deletion at any time.",
          ],
        },
        {
          heading: "5. Your rights",
          bullets: [
            "Access, correct, or delete the personal information we hold about you.",
            "Object to or restrict certain processing.",
            "Withdraw consent at any time.",
            "Lodge a complaint with a supervisory authority.",
          ],
        },
        {
          heading: "6. Security",
          paragraphs: [
            "We use industry-standard administrative, technical, and physical safeguards to protect your information. No system is 100% secure, but we work continuously to maintain a strong security posture.",
          ],
        },
        {
          heading: "7. Contact",
          paragraphs: [
            `For privacy enquiries, contact us at ${COMPANY.email} or write to ${COMPANY.address.full}.`,
          ],
        },
      ]}
    />
  );
}
