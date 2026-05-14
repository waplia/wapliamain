import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { COMPANY } from "@/data/companyInfo";

export default function Disclaimer() {
  return (
    <LegalPageLayout
      title="Disclaimer"
      description={`General disclaimer for content on ${COMPANY.url}.`}
      intro={`The information provided on ${COMPANY.url} is for general informational purposes only. ${COMPANY.legalName} makes no warranties about the completeness, reliability, or accuracy of this information.`}
      sections={[
        {
          heading: "1. No professional advice",
          paragraphs: [
            "Content on this site does not constitute legal, financial, tax, or any other form of professional advice. You should consult appropriate professionals before making decisions based on the information presented here.",
          ],
        },
        {
          heading: "2. External links",
          paragraphs: [
            "Our site may include links to external websites. We have no control over the content, privacy policies, or practices of third-party sites and accept no responsibility for them.",
          ],
        },
        {
          heading: "3. Project estimates & timelines",
          paragraphs: [
            "Estimates, timelines, and indicative pricing shared on this site or in initial conversations are illustrative only. Final scope, pricing, and delivery commitments are binding only when set out in a signed engagement agreement.",
          ],
        },
        {
          heading: "4. Trademarks",
          paragraphs: [
            "All trademarks, logos, and brand names mentioned on this site (other than our own) are the property of their respective owners and are referenced only for identification purposes.",
          ],
        },
        {
          heading: "5. Accuracy & changes",
          paragraphs: [
            "We may update or remove information on this site at any time without notice. We are not liable for any loss or damage arising from reliance on outdated content.",
          ],
        },
      ]}
    />
  );
}
