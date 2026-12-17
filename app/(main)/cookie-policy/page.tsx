import {
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/Legal/LegalPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description:
    "Learn how Palettiq uses cookies and similar technologies to support authentication and platform functionality.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      description="This policy explains how Palettiq uses cookies and similar browser storage technologies."
      current="/cookie-policy"
    >
      <LegalSection title="1. Introduction">
        <p>
          This Cookie Policy describes how Palettiq uses cookies and similar
          browser storage technologies. It explains what these technologies are,
          why we use them, and how you can manage them.
        </p>
      </LegalSection>

      <LegalSection title="2. What Are Cookies?">
        <p>
          Cookies are small pieces of data that a website stores in your
          browser. They are sent back to the website on subsequent requests and
          are commonly used to keep you signed in, remember preferences, and
          support core functionality. Cookies can be session-based (removed when
          you close your browser) or persistent (kept for a period of time).
        </p>
      </LegalSection>

      <LegalSection title="3. Cookies and Similar Technologies">
        <p>
          In addition to cookies, browsers provide other storage technologies
          such as{" "}
          <span className="font-medium text-foreground">localStorage</span> and{" "}
          <span className="font-medium text-foreground">sessionStorage</span>.
          These store data in the browser but are not sent automatically with
          every request, and they differ from cookies in how they are created
          and used.
        </p>
        <p>
          Palettiq uses cookies for authentication and uses localStorage for
          your appearance preference, as described below.
        </p>
      </LegalSection>

      <LegalSection title="4. Why Palettiq Uses Cookies">
        <p>
          Palettiq uses cookies primarily to support authentication and secure
          sessions. Without these cookies, you would not be able to stay signed
          in or use account features such as saving palettes, favorites, and
          projects.
        </p>
      </LegalSection>

      <LegalSection title="5. Essential Cookies">
        <p>
          Essential cookies and similar technologies are required for the
          platform to function. In Palettiq, these are the authentication
          session cookies described next. We do not use advertising, marketing,
          or third-party analytics cookies in the application.
        </p>
      </LegalSection>

      <LegalSection title="6. Authentication and Session Cookies">
        <p>
          Palettiq uses Supabase for authentication. When you sign in, Supabase
          stores an authentication session in cookies set on the Palettiq
          domain. These cookies allow the platform to recognize your session,
          load your account data, and keep you signed in across requests and
          visits.
        </p>
        <LegalList>
          <li>
            <span className="font-medium text-foreground">Purpose:</span>{" "}
            authentication and session management.
          </li>
          <li>
            <span className="font-medium text-foreground">Provider:</span>{" "}
            Supabase, on behalf of Palettiq.
          </li>
          <li>
            <span className="font-medium text-foreground">Scope:</span> set on
            the Palettiq site and used only to operate your session. These
            cookies are not used for advertising.
          </li>
          <li>
            <span className="font-medium text-foreground">Expiry:</span> session
            cookies may persist in the browser for a limited period and are
            refreshed while you remain active. Signing out removes your
            authenticated session.
          </li>
        </LegalList>
        <p>
          If you sign out or delete your account, the associated session is
          cleared.
        </p>
      </LegalSection>

      <LegalSection title="7. Functional Storage Technologies">
        <p>
          Palettiq stores your appearance preference (light, dark, or system) in
          your browser using localStorage, so that your chosen appearance is
          remembered on future visits. This value is stored in your browser and
          is not used for tracking.
        </p>
        <p>
          Palette exploration state, such as active filters, sorting, search
          terms, and pagination, is kept in the page URL where applicable and in
          memory during the visit. Palettiq does not store this exploration
          state in cookies or localStorage.
        </p>
        <p>
          Palettiq does not currently use sessionStorage in the application.
        </p>
      </LegalSection>

      <LegalSection title="8. Analytics and Performance Technologies">
        <p>
          Palettiq does not currently use third-party analytics, performance
          monitoring, or advertising scripts in the application. If this
          changes, this policy will be updated to describe the technologies used
          and any choices available to you.
        </p>
      </LegalSection>

      <LegalSection title="9. Third-Party Cookies">
        <p>
          Authentication session cookies are provided through Supabase as part
          of the sign-in system described above. Palettiq does not currently use
          third-party advertising or marketing cookies. External sites you visit
          through links on Palettiq may use their own cookies under their own
          policies.
        </p>
      </LegalSection>

      <LegalSection title="10. Cookie Duration">
        <p>
          Authentication session cookies last for a limited period and are
          refreshed while your session remains active. Closing your browser or
          signing out can end or clear a session. Your appearance preference
          stored in localStorage remains until you clear your browser storage or
          change the setting.
        </p>
      </LegalSection>

      <LegalSection title="11. Managing Cookies Through Browser Settings">
        <p>
          Most browsers let you view, manage, and delete cookies and other
          stored data through their settings. You can typically block cookies or
          clear storage for specific sites. The exact options depend on your
          browser and device.
        </p>
      </LegalSection>

      <LegalSection title="12. What Happens When Cookies Are Disabled?">
        <p>
          If you block or delete the authentication cookies, you may be unable
          to sign in or stay signed in, and account features such as saved
          palettes, favorites, and projects may not work. Clearing localStorage
          may reset your appearance preference. Public exploration and
          visualization features that do not require an account may continue to
          work.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to This Cookie Policy">
        <p>
          We may update this Cookie Policy from time to time. When we do, we
          will update the effective date at the top of this page. Please review
          this page periodically for the latest information.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact Information">
        <p>
          For questions about this Cookie Policy or the technologies described
          here, contact us at hello@palettiq.net. You can also review our Terms
          and Conditions and Privacy Policy for related information.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
