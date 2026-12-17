import {
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/Legal/LegalPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how Palettiq collects, uses, stores, and protects personal information and user data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what information Palettiq processes, why we process it, and the choices you have."
      current="/privacy-policy"
    >
      <LegalSection title="1. Introduction">
        <p>
          This Privacy Policy describes how Palettiq handles information when
          you use our palette discovery and visualization platform. It covers
          both the features available without an account and the account
          features that require sign-in.
        </p>
        <p>
          We aim to collect only what is necessary to operate the platform. You
          can explore palettes and use the visualizer without creating an
          account.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <p>
          The information we process falls into two broad groups: information
          you provide when you use account features, and information
          automatically processed by the platform and its infrastructure
          providers to deliver pages and maintain secure sessions.
        </p>
      </LegalSection>

      <LegalSection title="3. Information Provided by Users">
        <p>
          You provide information when you sign in and use account features.
          This includes the email address you use to request a sign-in link,
          information you add to your profile, the palettes and projects you
          save, and any feedback you submit.
        </p>
      </LegalSection>

      <LegalSection title="4. Account and Authentication Information">
        <p>
          Palettiq uses email-based magic link authentication. When you request
          sign-in, your email address is sent to our authentication provider,
          Supabase, which sends you a sign-in link and establishes an
          authenticated session. We do not store a password for your account.
        </p>
        <p>
          Authenticated sessions are maintained using cookies, as described in
          our Cookie Policy. Your account also has an internal account
          identifier used to associate your saved content with your account.
        </p>
      </LegalSection>

      <LegalSection title="5. Profile Information">
        <p>
          If you edit your profile, you may provide a username, display name, a
          short bio, and a website address. Your email address is associated
          with your account. Some information, such as an avatar, may come from
          your sign-in provider or account metadata where available. Content you
          add to your profile is stored with your account so that it can be
          displayed to you.
        </p>
      </LegalSection>

      <LegalSection title="6. Saved Palettes, Favorites, and Projects">
        <p>
          When you save a palette, mark it as a favorite, or add it to a
          project, we store records that associate that palette with your
          account and, where applicable, with the project. Projects include the
          name and description you provide. This data is used to display your
          saved content within your account.
        </p>
      </LegalSection>

      <LegalSection title="7. User-Generated Content and Feedback">
        <p>
          When you submit feedback through the feedback form, we store the
          feedback category and the message you write. Feedback is stored so
          that it can be reviewed and acted upon. Feedback submissions are not
          linked to your account identifier in our database, and you can submit
          feedback without signing in.
        </p>
      </LegalSection>

      <LegalSection title="8. Automatically Collected Information">
        <p>
          Like most web applications, Palettiq and its infrastructure providers
          process technical information needed to serve requests and keep the
          service secure and reliable. This can include standard server request
          information such as IP address, browser and device information, the
          pages requested, and timestamps. Request information can include the
          page path and any query parameters used for palette exploration,
          filtering, or search. This information is handled by our hosting and
          infrastructure providers as part of operating the service.
        </p>
        <p>
          We do not operate advertising or marketing tracking, and we do not use
          third-party analytics scripts in the application.
        </p>
      </LegalSection>

      <LegalSection title="9. How We Use Your Information">
        <p>We use the information described in this policy to:</p>
        <LegalList>
          <li>Authenticate you and maintain your session.</li>
          <li>
            Provide account features such as saves, favorites, and projects.
          </li>
          <li>Display your profile and saved content within your account.</li>
          <li>Receive and review feedback you submit.</li>
          <li>Operate, maintain, and secure the platform.</li>
          <li>Comply with applicable legal obligations.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="10. How We Store and Protect Information">
        <p>
          Account information, saved content, projects, profiles, and feedback
          are stored in our database provided by Supabase. We take reasonable
          measures to protect information, including relying on the security
          features of our infrastructure providers and restricting access to
          data needed for operations.
        </p>
        <p>
          No method of transmission or storage is completely secure, and we
          cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="11. Supabase and Authentication Services">
        <p>
          Palettiq uses Supabase for authentication and database storage. When
          you request a sign-in link or use account features, Supabase processes
          your email address, authentication session, and the records associated
          with your account on our behalf. Authentication sessions are
          established and refreshed through Supabase&apos;s session technology.
        </p>
      </LegalSection>

      <LegalSection title="12. Hosting and Infrastructure Providers">
        <p>
          Palettiq is served using third-party hosting infrastructure. These
          providers process standard technical request information and serve the
          application on our behalf. Fonts and static assets are delivered as
          part of the application.
        </p>
      </LegalSection>

      <LegalSection title="13. Third-Party Services and Data Processors">
        <p>
          We use third-party service providers to operate Palettiq, including
          Supabase for authentication and data storage and hosting providers for
          serving the application. These providers act as data processors and
          handle information as necessary to provide their services to us. We do
          not sell your personal information.
        </p>
      </LegalSection>

      <LegalSection title="14. Information Sharing and Disclosure">
        <p>
          We do not sell personal information. We may share information with the
          service providers described in this policy as needed to operate the
          platform, or where required by law, to protect rights and safety, or
          in connection with a transfer of the service. We share information
          only as necessary for these purposes.
        </p>
      </LegalSection>

      <LegalSection title="15. Data Retention">
        <p>
          We retain account information, saved content, projects, profile
          information, and feedback for as long as needed to provide the
          platform and for legitimate operational purposes. When you delete your
          account, we remove your account and associated data as described
          below. Some residual copies may remain for a limited time in backups
          or logs maintained by our infrastructure providers.
        </p>
      </LegalSection>

      <LegalSection title="16. User Privacy Rights and Choices">
        <p>
          Depending on where you live, you may have rights regarding your
          personal information, such as the ability to access, correct, or
          delete certain information. You can update profile information and
          manage your saved content within your account, and you can delete your
          account from your account settings. To make a request or ask a
          question, contact us at hello@palettiq.net.
        </p>
      </LegalSection>

      <LegalSection title="17. Account Deletion and Data Removal">
        <p>
          You can delete your account from your account settings. When you do,
          we delete your authentication account and the associated account data
          in our database, such as your profile, saved palettes, favorites, and
          projects. You are signed out as part of the deletion process.
        </p>
        <p>
          Feedback you submitted is stored separately from your account
          identifier, so it may remain after account deletion. If you have a
          specific request about data removal, contact us at hello@palettiq.net.
        </p>
      </LegalSection>

      <LegalSection title="18. International Data Transfers">
        <p>
          Our infrastructure providers may process and store information in
          countries other than your own. Where this occurs, we rely on our
          providers to apply appropriate safeguards for the handling of
          information as part of their services.
        </p>
      </LegalSection>

      <LegalSection title="19. Children's Privacy">
        <p>
          Palettiq is not directed to children, and we do not knowingly collect
          personal information from children. If you believe a child has
          provided personal information, contact us at hello@palettiq.net so we
          can address it.
        </p>
      </LegalSection>

      <LegalSection title="20. Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time. When we do, we
          will update the effective date at the top of this page. We encourage
          you to review this page periodically.
        </p>
      </LegalSection>

      <LegalSection title="21. Contact Information">
        <p>
          For questions about this Privacy Policy or how your information is
          handled, contact us at hello@palettiq.net. You can also review our
          Terms and Conditions and Cookie Policy for related information.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
