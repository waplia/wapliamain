import { LegalPage } from "./LegalPage";
import { cookiePolicy } from "@/data/legal";

export default function CookiePolicy() {
  return (
    <LegalPage
      doc={cookiePolicy}
      path="/cookie-policy"
      description="How Waplia Digital Solutions uses cookies and similar technologies on waplia.com, including categories and how to manage them."
    />
  );
}
