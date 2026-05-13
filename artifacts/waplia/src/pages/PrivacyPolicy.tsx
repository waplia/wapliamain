import { LegalPage } from "./LegalPage";
import { privacyPolicy } from "@/data/legal";

export default function PrivacyPolicy() {
  return (
    <LegalPage
      doc={privacyPolicy}
      path="/privacy-policy"
      description="Waplia Digital Solutions Privacy Policy: what personal data we collect, how we use it, and the rights you have over it."
    />
  );
}
