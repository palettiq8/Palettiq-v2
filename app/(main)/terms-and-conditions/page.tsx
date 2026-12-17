import {
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/Legal/LegalPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Read the terms and conditions governing your use of Palettiq, including platform features, user responsibilities, and content usage.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      description="These terms explain the rules, responsibilities, and conditions that apply when you use Palettiq."
      current="/terms-and-conditions"
    >
      <LegalSection title="1. Introduction">
        <p>
          These Terms and Conditions (&quot;Terms&quot;) govern your access to
          and use of Palettiq, a platform for discovering and visualizing color
          palettes. By using Palettiq, you agree to these Terms. If you do not
          agree, please do not use the platform.
        </p>
        <p>
          These Terms should be read together with our Privacy Policy and Cookie
          Policy, which describe how we handle information and browser storage.
        </p>
      </LegalSection>

      <LegalSection title="2. Acceptance of Terms">
        <p>
          By accessing or using any part of Palettiq, including browsing
          palettes or using the palette visualizer, you confirm that you have
          read, understood, and agree to be bound by these Terms. If you create
          an account, you agree to these Terms on behalf of yourself.
        </p>
      </LegalSection>

      <LegalSection title="3. About Palettiq">
        <p>
          Palettiq is a palette discovery and visualization platform. It helps
          you browse published color palettes and preview how their colors work
          in real website, dashboard, e-commerce, and mobile layouts. Palettiq is
          not a palette-generation or color-generation tool.
        </p>
        <p>
          The platform also provides focused palette topic pages that start with
          a specific color characteristic or design context and connect into the
          same exploration experience, as well as account features such as saved
          palettes, favorites, projects, profile management, and feedback
          submission.
        </p>
      </LegalSection>

      <LegalSection title="4. Eligibility to Use the Platform">
        <p>
          You may use the public exploration and visualization features without
          creating an account. Account features require sign-in. By using
          Palettiq, you confirm that you are able to enter into a binding
          agreement and that you will comply with these Terms and all applicable
          laws.
        </p>
      </LegalSection>

      <LegalSection title="5. User Accounts and Account Security">
        <p>
          Accounts are created and accessed using email-based magic link
          authentication. You do not set or store a password with Palettiq.
          Instead, you receive a sign-in link by email that authenticates your
          session.
        </p>
        <p>
          You are responsible for keeping access to your email account secure,
          because access to that email allows sign-in to your Palettiq account.
          You are responsible for activity that occurs under your account. If
          you believe your account has been accessed without authorization,
          contact us at hello@palettiq.net.
        </p>
      </LegalSection>

      <LegalSection title="6. Platform Features and Services">
        <p>Palettiq currently provides the following core experiences:</p>
        <LegalList>
          <li>
            <span className="font-medium text-foreground">
              Palette exploration
            </span>{" "}
            for browsing and discovering palettes through the main Explore view
            and focused palette topic pages, including search, filters, sorting,
            and pagination.
          </li>
          <li>
            <span className="font-medium text-foreground">
              Palette visualization
            </span>{" "}
            for previewing palettes in interface contexts.
          </li>
          <li>
            <span className="font-medium text-foreground">
              Account features
            </span>{" "}
            including saved palettes, favorites, projects, profiles, and
            feedback.
          </li>
        </LegalList>
        <p>
          We may add, change, or remove features over time. Descriptions of
          features reflect what is currently available.
        </p>
      </LegalSection>

      <LegalSection title="7. Palette Exploration and Discovery">
        <p>
          Palettiq lets you browse and discover color palettes through the main
          Explore view and focused palette topic pages. You can search by
          palette or color name, filter palettes across available discovery
          categories (such as color families, harmonies, moods, styles,
          temperatures, industries, use cases, and modes), and sort results.
          Topic pages start with matching filters selected and keep their own
          URL while you browse; changing filters can take you to the main
          Explore view with the relevant filter parameters. Individual palettes
          display their colors and related details, and you can explore similar
          palettes.
        </p>
        <p>
          Exploration results may include palette content and descriptive
          details originating from Palettiq or from other sources. Availability,
          ordering, and composition of results may change.
        </p>
      </LegalSection>

      <LegalSection title="8. Palette Visualization and Preview">
        <p>
          The visualizer lets you preview a palette within interface templates,
          with the palette colors mapped to interface roles. Where available,
          you can adjust color-role mappings, switch between light and dark
          appearance, change preview sizes, and use undo, redo, and reset
          controls.
        </p>
        <p>
          Visualization previews are illustrative. Appearance in a preview does
          not guarantee identical rendering in your own project, because results
          depend on your implementation, devices, and display conditions.
        </p>
      </LegalSection>

      <LegalSection title="9. Saved Palettes, Favorites, and Projects">
        <p>
          When signed in, you can save palettes, mark palettes as favorites, and
          organize saved palettes into projects. You can create, edit, and
          delete projects, and add or remove palettes from them. Saved items are
          associated with your account and are visible to you within your
          account area.
        </p>
        <p>
          You are responsible for managing your saved content. Deleting a
          project removes palettes from that project, and deleting your account
          is handled as described in our Privacy Policy.
        </p>
      </LegalSection>

      <LegalSection title="10. User Responsibilities">
        <p>When using Palettiq, you agree to:</p>
        <LegalList>
          <li>Provide accurate information where the platform asks for it.</li>
          <li>Keep access to your email account and session secure.</li>
          <li>Use the platform only for lawful purposes.</li>
          <li>
            Respect the rights of others when submitting feedback or other
            content.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="11. Acceptable Use">
        <p>
          You agree to use Palettiq in a reasonable manner and not in a way that
          interferes with the platform or other users. You may browse, search,
          visualize, and save palettes for your own legitimate design and
          development work.
        </p>
      </LegalSection>

      <LegalSection title="12. Intellectual Property Rights">
        <p>
          Palettiq owns and operates the platform, including its software,
          design, interface, branding, and original written content. These
          elements are protected by applicable intellectual property laws and
          remain the property of Palettiq or its licensors.
        </p>
        <p>
          Nothing in these Terms transfers ownership of Palettiq to you. You may
          not copy, modify, distribute, or create derivative works from the
          platform itself except as permitted by applicable law or with our
          written permission.
        </p>
      </LegalSection>

      <LegalSection title="13. Palette Content and Usage Rights">
        <p>
          Color palettes and their descriptive details may originate from
          Palettiq or from other sources, and we do not claim that every palette
          on the platform is exclusively owned by Palettiq. You may use
          individual color values from palettes for your own design and
          development work. However, we do not grant you exclusive rights to any
          palette, and third parties may use similar colors.
        </p>
        <p>
          Where a palette or its descriptive content belongs to a third party,
          your use may be subject to that party&apos;s rights. You are
          responsible for ensuring your use of any content complies with
          applicable rights.
        </p>
      </LegalSection>

      <LegalSection title="14. User-Generated Content">
        <p>
          Some features allow you to submit content, such as profile information
          (for example, a username, display name, bio, and website) and feedback
          messages. You retain ownership of the content you submit.
        </p>
        <p>
          By submitting content, you grant Palettiq a limited license to store,
          process, and display that content for the purpose of operating the
          platform. For example, feedback is stored so that it can be reviewed.
          You are responsible for making sure your content is accurate and does
          not violate the rights of others or any applicable law.
        </p>
      </LegalSection>

      <LegalSection title="15. Prohibited Activities">
        <p>You agree not to:</p>
        <LegalList>
          <li>
            Attempt to gain unauthorized access to accounts, systems, or data.
          </li>
          <li>
            Interfere with, disrupt, or overload the platform or its
            infrastructure.
          </li>
          <li>
            Use automated means to access the platform in a way that harms
            service availability.
          </li>
          <li>
            Submit feedback or other content that is unlawful, abusive, or
            infringing.
          </li>
          <li>Use the platform to violate any applicable law or regulation.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="16. Third-Party Services and External Links">
        <p>
          Palettiq relies on third-party infrastructure providers, including
          Supabase for authentication and data storage, and hosting providers
          for serving the application. These providers process information as
          described in our Privacy Policy. The platform may also contain links
          to external sites or services, which are governed by their own terms
          and policies.
        </p>
      </LegalSection>

      <LegalSection title="17. Service Availability and Modifications">
        <p>
          We aim to keep Palettiq available, but the platform is provided on an
          &quot;as available&quot; basis. We may modify, suspend, or discontinue
          features, and we may perform maintenance that temporarily affects
          availability. We are not liable for interruptions that are outside our
          reasonable control.
        </p>
      </LegalSection>

      <LegalSection title="18. Disclaimer of Warranties">
        <p>
          Palettiq is provided &quot;as is&quot; and &quot;as available&quot;
          without warranties of any kind, whether express or implied, to the
          fullest extent permitted by law. We do not warrant that the platform
          will be uninterrupted, error-free, or that palette previews will match
          your final implementation.
        </p>
      </LegalSection>

      <LegalSection title="19. Limitation of Liability">
        <p>
          To the fullest extent permitted by law, Palettiq and its operators are
          not liable for any indirect, incidental, special, consequential, or
          punitive damages, or for any loss of data, profits, or opportunities,
          arising from your use of or inability to use the platform. Nothing in
          these Terms limits liability that cannot be limited under applicable
          law.
        </p>
      </LegalSection>

      <LegalSection title="20. Account Suspension and Termination">
        <p>
          You may stop using Palettiq at any time, and you can delete your
          account from your account settings. We may suspend or terminate access
          if we reasonably believe these Terms have been violated, or where
          necessary to protect the platform, its users, or comply with the law.
        </p>
      </LegalSection>

      <LegalSection title="21. Changes to These Terms">
        <p>
          We may update these Terms from time to time. When we do, we will
          update the effective date at the top of this page. Your continued use
          of Palettiq after changes take effect means you accept the updated
          Terms.
        </p>
      </LegalSection>

      <LegalSection title="22. Governing Law">
        <p>
          These Terms are governed by the laws applicable in the jurisdiction
          where Palettiq operates, without regard to conflict-of-law principles.
          If you need details about the specific jurisdiction that applies,
          please contact us.
        </p>
      </LegalSection>

      <LegalSection title="23. Contact Information">
        <p>
          For questions about these Terms, contact us at hello@palettiq.net. You
          can also review our Privacy Policy and Cookie Policy for more
          information about data handling and browser storage.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
