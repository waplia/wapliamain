import { LegalPage } from "./LegalPage";
import { termsConditions } from "@/data/legal";

export default function TermsConditions() {
  return (
    <LegalPage
      doc={termsConditions}
      path="/terms-and-conditions"
      description="Terms & Conditions governing the use of waplia.com and the services provided by Waplia Digital Solutions."
    />
  );
}
