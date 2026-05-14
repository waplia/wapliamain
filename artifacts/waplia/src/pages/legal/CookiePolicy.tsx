import { LegalPageLayout } from "@/components/sections/LegalPageLayout";
import { COMPANY } from "@/data/companyInfo";

export default function CookiePolicy() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      description={`How ${COMPANY.legalName} uses cookies on ${COMPANY.url}.`}
      intro={`This Cookie Policy explains how ${COMPANY.legalName} uses cookies and similar technologies on ${COMPANY.url}.`}
      sections={[
        {
          heading: "1. What are cookies?",
          paragraphs: [
            "Cookies are small text files placed on your device when you visit a website. They help the site remember your actions and preferences, and provide information to site owners about how the site is used.",
          ],
        },
        {
          heading: "2. Cookies we use",
          bullets: [
            "Essential cookies — required for core site functionality (navigation, form submission, security).",
            "Analytics cookies — help us understand which pages are visited and how visitors interact with the site.",
            "Preference cookies — remember choices like language and theme.",
            "Marketing cookies — used by embedded third-party services (e.g. ad pixels) only where explicitly enabled.",
          ],
        },
        {
          heading: "3. Managing cookies",
          paragraphs: [
            "Most browsers allow you to control cookies through their settings. You can block, delete, or restrict cookies at any time. Note that disabling essential cookies may affect site functionality.",
          ],
        },
        {
          heading: "4. Third-party services",
          paragraphs: [
            "We may use third-party analytics or embedded content (e.g. video players, social widgets) that set their own cookies, governed by their own policies.",
          ],
        },
        {
          heading: "5. Updates",
          paragraphs: [
            "We may update this Cookie Policy from time to time. The latest version will always be available on this page.",
          ],
        },
        {
          heading: "6. Contact",
          paragraphs: [`For questions about cookies, contact ${COMPANY.email}.`],
        },
      ]}
    />
  );
}
