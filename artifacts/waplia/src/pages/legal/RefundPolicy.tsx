import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { COMPANY } from "@/data/companyInfo";

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund Policy"
      description={`Refund and cancellation terms for ${COMPANY.legalName} services.`}
      intro={`This Refund Policy outlines the terms under which ${COMPANY.legalName} may issue refunds or accept cancellations for services rendered.`}
      sections={[
        {
          heading: "1. Project-based services",
          paragraphs: [
            "Custom development projects are billed in milestones. Once a milestone is delivered and accepted, the corresponding payment becomes non-refundable. Partial refunds for in-progress work are considered case by case based on hours invested.",
          ],
        },
        {
          heading: "2. Retainer & subscription services",
          paragraphs: [
            "Retainer agreements (maintenance, marketing, hosting) may be cancelled with 30 days' written notice. Pre-paid amounts for un-utilised future months will be refunded on a pro-rata basis.",
          ],
        },
        {
          heading: "3. Non-refundable items",
          bullets: [
            "Discovery, audit, strategy, and consultation hours already delivered.",
            "Third-party costs (domains, hosting, paid ads, licences, plugins) procured on your behalf.",
            "Custom design and development work that has been delivered and approved.",
          ],
        },
        {
          heading: "4. How to request a refund",
          paragraphs: [
            `To request a refund, email ${COMPANY.email} with your project reference, the milestone in question, and the reason for the request. We will respond within five business days.`,
          ],
        },
        {
          heading: "5. Processing time",
          paragraphs: [
            "Approved refunds are processed to the original payment method within 10–15 business days.",
          ],
        },
        {
          heading: "6. Disputes",
          paragraphs: [
            "If we cannot reach an agreement, the matter will be resolved per the dispute resolution clause in your signed engagement agreement.",
          ],
        },
      ]}
    />
  );
}
