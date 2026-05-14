import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { COMPANY } from "@/data/companyInfo";

export default function TermsAndConditions() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      description={`Terms governing the use of ${COMPANY.url} and engagement with ${COMPANY.legalName}.`}
      intro={`These Terms & Conditions govern your use of ${COMPANY.url} and any services delivered by ${COMPANY.legalName}. By accessing the site or engaging us, you agree to these terms.`}
      sections={[
        {
          heading: "1. Acceptance of terms",
          paragraphs: [
            "By using this website or signing a project agreement with us, you acknowledge that you have read and agree to these Terms & Conditions.",
          ],
        },
        {
          heading: "2. Services",
          paragraphs: [
            "We provide web, mobile, software, AI, blockchain, cloud, and digital marketing services as scoped in individual statements of work or proposals. Project-specific terms are binding alongside these general terms.",
          ],
        },
        {
          heading: "3. Intellectual property",
          paragraphs: [
            "All content on this website (logos, text, graphics, code samples) is owned by or licensed to us and is protected by copyright and trademark laws. Project deliverables transfer to the client per the terms of each engagement, after full payment.",
          ],
        },
        {
          heading: "4. Acceptable use",
          bullets: [
            "Do not use the site for any unlawful purpose.",
            "Do not attempt to disrupt, scrape, or reverse-engineer the site.",
            "Do not transmit harmful code or attempt unauthorised access.",
          ],
        },
        {
          heading: "5. Limitation of liability",
          paragraphs: [
            "To the maximum extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages arising from your use of the website or our services. Our total liability is limited to fees actually paid for the specific service in question.",
          ],
        },
        {
          heading: "6. Governing law",
          paragraphs: [
            "These terms are governed by the laws of India, with disputes subject to the exclusive jurisdiction of the courts of Jaipur, Rajasthan.",
          ],
        },
        {
          heading: "7. Changes",
          paragraphs: ["We may update these terms at any time. Continued use of the site after changes constitutes acceptance."],
        },
        {
          heading: "8. Contact",
          paragraphs: [`For questions about these terms, contact ${COMPANY.email}.`],
        },
      ]}
    />
  );
}
