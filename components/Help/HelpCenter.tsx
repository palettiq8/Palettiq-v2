"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LifeBuoy, Search } from "lucide-react";

import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EmptyState } from "@/components/EmptyState";
import { useAuth } from "@/hooks/useAuth";
import { useAuthDialogStore } from "@/store/useAuthDialogStore";

interface HelpLink {
  label: string;
  href?: string;
  action?: "open-auth";
}

interface HelpAnswer {
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  links?: HelpLink[];
}

interface HelpQuestion {
  id: string;
  question: string;
  keywords?: string[];
  answer: HelpAnswer;
}

interface HelpCategory {
  id: string;
  title: string;
  description: string;
  questions: HelpQuestion[];
}

const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Learn what Palettiq is and how to find your way around.",
    questions: [
      {
        id: "what-is-palettiq",
        question: "What is Palettiq?",
        keywords: ["about", "overview", "platform", "purpose"],
        answer: {
          paragraphs: [
            "Palettiq helps you discover color palettes and see how they work in real designs. Browse published palettes, then preview them in website, dashboard, e-commerce, and mobile app layouts before you choose one.",
            "A palette can look balanced as a row of swatches and still feel wrong in a real interface. The visualizer maps its colors to Primary, Secondary, Accent, Background, Surface, Text, and Muted roles so you can judge hierarchy, contrast, and balance in context.",
            "Palettiq is focused on palette discovery and visualization. It is not a palette generator, and it is not a design system tool.",
          ],
          links: [{ label: "Explore palettes", href: "/" }],
        },
      },
      {
        id: "need-an-account",
        question: "Do I need an account to use Palettiq?",
        keywords: ["sign in", "sign up", "guest", "public", "free"],
        answer: {
          paragraphs: [
            "No. You can browse, search, filter, and sort palettes, view palette details, use the visualizer, and download palettes without signing in.",
            "An account is needed only for account features such as saving palettes, favorites, projects, and your profile.",
          ],
          links: [{ label: "Create an account", action: "open-auth" }],
        },
      },
      {
        id: "platform-areas",
        question: "How is Palettiq organized?",
        keywords: ["navigation", "layout", "sections", "where"],
        answer: {
          bullets: [
            "The home page is the main Explore view for browsing, searching, filtering, and sorting palettes.",
            "Focused palette topic pages highlight specific color families, harmonies, moods, styles, temperatures, industries, use cases, and modes.",
            "A palette's details page shows its colors, accessibility information, and options.",
            "The visualizer previews a palette inside interface templates.",
            "Your account area holds your saved palettes, favorites, projects, profile, and settings.",
          ],
        },
      },
    ],
  },
  {
    id: "palette-exploration",
    title: "Palette Exploration",
    description:
      "Discover palettes with search, filters, sorting, topic pages, and details.",
    questions: [
      {
        id: "browse-palettes",
        question: "How do I browse and discover palettes?",
        keywords: ["explore", "browse", "home", "grid", "discover"],
        answer: {
          paragraphs: [
            "The home page shows palettes in a browsable grid. Scroll to see more, and use the pagination controls to move between pages.",
            "Focused palette topic pages provide a starting point for a specific color family, harmony, mood, style, temperature, industry, use case, or mode. They use the same palette grid and Explore controls, with matching filters already selected.",
          ],
          links: [
            { label: "Browse all palettes", href: "/" },
            { label: "Green color palettes", href: "/palettes/color/green" },
            { label: "Calm palettes", href: "/palettes/mood/calm" },
          ],
        },
      },
      {
        id: "palette-topic-pages",
        question: "How do palette topic pages work?",
        keywords: [
          "topic page",
          "focused page",
          "category page",
          "combination",
          "landing page",
        ],
        answer: {
          paragraphs: [
            "Palette topic pages are focused browsing pages for a single palette category or a supported combination, such as a color family with a mood, style, industry, or use case.",
            "A topic page opens with its matching filter selected and keeps its own URL while you sort or move through pages. If you change filters from the color bar or Filters panel, Palettiq opens the main Explore view with the topic filters and your filter changes applied. Choosing Continue exploring, the Palettiq logo, the Palettes link, or the Home breadcrumb opens Explore without any filters.",
            "Searching from a topic page opens Explore with only your search query, without carrying over the topic filters.",
          ],
          links: [
            { label: "Green color palettes", href: "/palettes/color/green" },
            {
              label: "Blue and calm palettes",
              href: "/palettes/color/blue/mood/calm",
            },
          ],
        },
      },
      {
        id: "search-palettes",
        question: "How do I search for a palette?",
        keywords: [
          "search",
          "find",
          "name",
          "color name",
          "keyword",
          "enter",
          "submit",
        ],
        answer: {
          paragraphs: [
            "On the home page, use the search field in the header to search palettes by name or color name. Results update as you type.",
            "On a focused palette topic page, typing in the header search does not change the page until you press Enter. Submitting the search opens the main Explore view with only your search query; the topic page's filters are not carried over.",
          ],
        },
      },
      {
        id: "filter-palettes",
        question: "How do I filter palettes?",
        keywords: [
          "filter",
          "filters",
          "color family",
          "mood",
          "style",
          "industry",
          "use case",
        ],
        answer: {
          paragraphs: [
            "Open the Filters panel from the header on the home page. You can filter by categories such as color families, modes, harmonies, temperatures, tones, brightness, saturation, contrast, industries, use cases, moods, emotions, psychologies, styles, themes, seasons, and eras.",
            "Select the options you want, then apply the filters. You can clear all filters at any time.",
            "On a focused palette topic page, changing filter selections opens the main Explore view with the topic page's filters and your new selections combined. Use Clear all to remove the filters and browse everything.",
          ],
        },
      },
      {
        id: "sort-palettes",
        question: "How do I sort palettes?",
        keywords: ["sort", "order", "trending", "popular", "recent", "oldest"],
        answer: {
          paragraphs: [
            "Use the sort menu on the home page to order results. Available options include All, Trending, Most popular, Most saved, Most downloaded, Recently added, and Oldest.",
            "On a focused palette topic page, sorting updates the results while keeping the topic page's clean URL.",
          ],
        },
      },
      {
        id: "return-to-all-palettes",
        question: "How do I return to all palettes?",
        keywords: [
          "clear filters",
          "reset filters",
          "all palettes",
          "home",
          "unfiltered",
          "topic page",
        ],
        answer: {
          paragraphs: [
            "On the main Explore page, open the Filters panel and choose Clear all.",
            "From a focused palette topic page, choose Continue exploring, select the Palettiq logo or Palettes link, or use the Home breadcrumb to open the main Explore view with no filters applied.",
          ],
          links: [{ label: "Browse all palettes", href: "/" }],
        },
      },
      {
        id: "palette-details",
        question: "What can I see on a palette's details page?",
        keywords: ["details", "hex", "color information", "accessibility"],
        answer: {
          paragraphs: [
            "The details page shows the palette's colors, color breakdown, color vision accessibility previews, and contrast analysis, along with related palettes.",
            "You can open it from a palette card by choosing View details.",
          ],
        },
      },
      {
        id: "similar-palettes",
        question: "How do I find similar palettes?",
        keywords: ["similar", "related", "explore similar", "discover"],
        answer: {
          paragraphs: [
            "Open a palette's actions menu and choose Explore similar. The home page will show palettes related to the selected palette. Use the Back to explore button to return to the normal results.",
          ],
        },
      },
      {
        id: "copy-color",
        question: "How do I copy a color value?",
        keywords: ["copy", "hex", "clipboard", "color"],
        answer: {
          paragraphs: [
            "Click a color swatch on a palette card to copy its HEX value. On the details page and palette actions, you can also copy a palette in multiple formats, including HEX, RGB, HSL, and more.",
          ],
        },
      },
      {
        id: "download-palette",
        question: "Can I download a palette?",
        keywords: ["download", "png", "svg", "export"],
        answer: {
          paragraphs: [
            "Yes. Open a palette's actions menu and choose Download as PNG or Download as SVG.",
          ],
        },
      },
    ],
  },
  {
    id: "palette-visualization",
    title: "Palette Visualization",
    description:
      "Preview palettes in website, dashboard, e-commerce, and mobile app layouts and adjust color roles.",
    questions: [
      {
        id: "open-visualizer",
        question: "How do I open the visualizer?",
        keywords: ["visualize", "visualizer", "preview", "open"],
        answer: {
          paragraphs: [
            "Open a palette's actions menu and choose Visualize palette. The visualizer opens with your palette applied to the current template.",
          ],
        },
      },
      {
        id: "color-mapping",
        question: "How does automatic color mapping work?",
        keywords: ["mapping", "roles", "primary", "background", "automatic", "auto"],
        answer: {
          paragraphs: [
            "The visualizer maps palette colors to interface roles automatically: Primary, Secondary, Accent, Background, Surface, Text, and Muted. Roles marked as automatic follow the palette.",
            "The color mapping panel shows the current color for each role.",
          ],
        },
      },
      {
        id: "manual-color-roles",
        question: "How do I change a color role manually?",
        keywords: ["manual", "override", "change color", "role", "custom color"],
        answer: {
          steps: [
            "In the visualizer sidebar, select the role you want to change.",
            "Choose a color from the palette or enter a custom HEX value.",
            "Apply the change to update the preview.",
          ],
          paragraphs: [
            "A role you change becomes manual. You can reset an individual role, or use Reset all to return every role to automatic.",
          ],
        },
      },
      {
        id: "light-dark",
        question: "Can I preview a palette in light and dark mode?",
        keywords: ["light", "dark", "theme", "appearance", "mode"],
        answer: {
          paragraphs: [
            "Yes. Use the Theme controls in the visualizer sidebar to switch the interface preview between light and dark modes.",
          ],
        },
      },
      {
        id: "templates",
        question: "Which interface templates are available?",
        keywords: ["template", "website", "dashboard", "ecommerce", "mobile"],
        answer: {
          paragraphs: [
            "You can preview your palette in Website, Dashboard, E-commerce, and Mobile app templates. Choose a template from the Templates list in the sidebar.",
          ],
        },
      },
      {
        id: "viewport",
        question: "How do I preview different screen sizes?",
        keywords: ["viewport", "responsive", "desktop", "tablet", "mobile", "screen size"],
        answer: {
          paragraphs: [
            "Use the Viewport controls to switch between Desktop, Tablet, and Mobile previews. The viewport options apply to templates other than the mobile app template.",
          ],
        },
      },
      {
        id: "visualizer-undo",
        question: "How do undo, redo, and reset work?",
        keywords: ["undo", "redo", "reset", "history"],
        answer: {
          paragraphs: [
            "The visualizer header has Undo and Redo to step through your changes, and Reset to restore the automatic color mapping and default template, theme, and viewport.",
          ],
        },
      },
      {
        id: "visualizer-fullscreen",
        question: "Can I view a palette fullscreen?",
        keywords: ["fullscreen", "view mode", "showcase", "expand"],
        answer: {
          paragraphs: [
            "Yes. From a palette's actions menu, choose Open fullscreen for a full-color view, or View mode for a presentation-style view of the palette.",
          ],
        },
      },
      {
        id: "visualizer-affects-saves",
        question: "Do visualizer changes affect saved palettes?",
        keywords: ["save", "change", "permanent", "affect"],
        answer: {
          paragraphs: [
            "No. Visualizer changes are a separate preview layer. They do not change the original palette or the palettes you have saved.",
          ],
        },
      },
    ],
  },
  {
    id: "account-authentication",
    title: "Account & Authentication",
    description: "Sign in, manage your session, and understand verification.",
    questions: [
      {
        id: "create-account",
        question: "How do I create an account?",
        keywords: ["create account", "sign up", "register", "sign in"],
        answer: {
          steps: [
            "Choose Login from the header.",
            "Enter your email address and request a sign-in link.",
            "Open the email and click the link to finish signing in.",
          ],
          paragraphs: [
            "Your account is created automatically the first time you sign in with your email.",
          ],
        },
      },
      {
        id: "magic-link",
        question: "How does Magic Link sign-in work?",
        keywords: ["magic link", "email link", "sign in", "login", "password"],
        answer: {
          paragraphs: [
            "Palettiq signs you in with a secure link sent to your email. Enter your email to receive the link, then open it to establish your session. You do not need a password.",
          ],
        },
      },
      {
        id: "email-verification",
        question: "Is my email address verified?",
        keywords: ["verified", "verification", "email status"],
        answer: {
          paragraphs: [
            "Your account settings show whether your email address is verified. Signing in through the email link confirms your email address.",
          ],
        },
      },
      {
        id: "didnt-receive-email",
        question: "I didn't receive the sign-in email. What should I do?",
        keywords: ["email", "not received", "spam", "magic link missing"],
        answer: {
          bullets: [
            "Check your spam or promotions folder.",
            "Make sure you entered the correct email address.",
            "Request a new link after a short wait.",
            "If it still does not arrive, contact us at hello@palettiq.net.",
          ],
        },
      },
      {
        id: "link-expired",
        question: "My sign-in link expired or stopped working.",
        keywords: ["expired", "invalid link", "otp expired", "link not working"],
        answer: {
          paragraphs: [
            "Sign-in links are time-limited. If a link has expired, return to the login dialog and request a new sign-in link.",
          ],
        },
      },
      {
        id: "sign-out",
        question: "How do I sign out?",
        keywords: ["sign out", "logout", "log out", "session"],
        answer: {
          paragraphs: [
            "Open your profile menu in the header and choose Sign Out. You can also sign out from the Session section of your account settings.",
          ],
        },
      },
    ],
  },
  {
    id: "saved-favorites",
    title: "Saved Palettes & Favorites",
    description: "Keep palettes you like and return to them later.",
    questions: [
      {
        id: "save-palette",
        question: "How do I save a palette?",
        keywords: ["save", "bookmark", "saved"],
        answer: {
          paragraphs: [
            "Signed in, use the save (bookmark) control on a palette card to save it. Saved palettes appear in the Saved section of your account.",
          ],
        },
      },
      {
        id: "favorite-palette",
        question: "How do I add a palette to favorites?",
        keywords: ["favorite", "star", "favourite"],
        answer: {
          paragraphs: [
            "Signed in, use the star control on a palette card to add it to your favorites. Favorites appear in the Favorites section of your account.",
          ],
        },
      },
      {
        id: "saved-vs-favorites",
        question: "What is the difference between saved and favorites?",
        keywords: ["difference", "saved", "favorites"],
        answer: {
          paragraphs: [
            "Saved palettes are palettes you keep for later. Favorites let you highlight palettes you especially like. A palette can be both saved and favorited.",
          ],
        },
      },
      {
        id: "find-saved",
        question: "Where can I find my saved and favorite palettes?",
        keywords: ["find", "where", "saved", "favorites", "account"],
        answer: {
          paragraphs: [
            "Both are available in your account area. Open your account from the profile menu in the header to see recent saves and favorites, or use the Saved and Favorites sections in your account sidebar.",
          ],
        },
      },
      {
        id: "remove-saved",
        question: "How do I remove a saved or favorite palette?",
        keywords: ["remove", "unsave", "unfavorite", "delete"],
        answer: {
          paragraphs: [
            "Use the same save or star control on the palette card to toggle it off. The change is reflected in your account immediately.",
          ],
        },
      },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    description: "Organize saved palettes into collections.",
    questions: [
      {
        id: "what-is-project",
        question: "What is a project?",
        keywords: ["project", "organize", "collection", "group"],
        answer: {
          paragraphs: [
            "A project is a collection that helps you organize saved palettes. Each project has a name and an optional description, and shows how many palettes it contains.",
          ],
        },
      },
      {
        id: "create-project",
        question: "How do I create a project?",
        keywords: ["create project", "new project", "add project"],
        answer: {
          steps: [
            "Open your account menu and find Projects.",
            "Use the create project action.",
            "Enter a project name and an optional description, then save.",
          ],
          paragraphs: [
            "You can also create a project from the Add to projects dialog when saving a palette.",
          ],
        },
      },
      {
        id: "add-palette-to-project",
        question: "How do I add a palette to a project?",
        keywords: ["add to project", "organize", "palette into project"],
        answer: {
          paragraphs: [
            "Open a palette's actions menu and choose Add to projects. Select one or more projects and confirm. A palette can belong to more than one project.",
          ],
        },
      },
      {
        id: "remove-palette-from-project",
        question: "How do I remove a palette from a project?",
        keywords: ["remove from project", "take out", "palette removal"],
        answer: {
          paragraphs: [
            "Open the project from your account and remove the palette from it. Removing a palette from a project does not delete the original palette.",
          ],
        },
      },
      {
        id: "delete-project",
        question: "How do I delete a project?",
        keywords: ["delete project", "remove project"],
        answer: {
          paragraphs: [
            "Open the project and use its options menu to delete it. Deleting a project removes the project and the palettes inside it; your original palettes remain in your account.",
          ],
        },
      },
    ],
  },
  {
    id: "profile-settings",
    title: "Profile & Settings",
    description: "Manage your profile details and appearance.",
    questions: [
      {
        id: "edit-profile",
        question: "How do I edit my profile?",
        keywords: ["profile", "edit", "username", "display name", "bio", "website"],
        answer: {
          paragraphs: [
            "In your account, choose Edit profile. You can update your username, display name, bio, and website, then save your changes.",
          ],
        },
      },
      {
        id: "appearance",
        question: "How do I change the appearance?",
        keywords: ["theme", "appearance", "light", "dark", "system"],
        answer: {
          paragraphs: [
            "Open your account settings and select Light, Dark, or System under Appearance. System follows your device setting.",
          ],
        },
      },
      {
        id: "available-settings",
        question: "What settings are available?",
        keywords: ["settings", "account", "security", "session", "delete"],
        answer: {
          bullets: [
            "Account information, including your email and verification status.",
            "Appearance preferences.",
            "Session options, including signing out.",
            "Account deletion.",
          ],
        },
      },
      {
        id: "delete-account",
        question: "How do I delete my account?",
        keywords: ["delete account", "remove account", "close account"],
        answer: {
          paragraphs: [
            "Open your account settings and choose Delete Account. Deleting your account permanently removes your account and associated data, and signs you out. This cannot be undone.",
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Fix common issues with loading, sessions, and results.",
    questions: [
      {
        id: "page-not-loading",
        question: "A page isn't loading or looks out of date.",
        keywords: ["loading", "not loading", "stuck", "outdated", "refresh"],
        answer: {
          steps: [
            "Refresh the page.",
            "Check your internet connection.",
            "Try again in a new browser tab.",
            "If the problem continues, contact us at hello@palettiq.net.",
          ],
        },
      },
      {
        id: "sign-in-not-sticking",
        question: "I clicked the sign-in link but I'm still signed out.",
        keywords: ["sign in not working", "session", "cookie", "still signed out"],
        answer: {
          paragraphs: [
            "Make sure you opened the link in the same browser where you requested it, and that cookies are allowed for the site. Then request a fresh link and try again.",
            "If it still does not work, contact us at hello@palettiq.net.",
          ],
        },
      },
      {
        id: "save-not-updating",
        question: "My save or favorite action didn't update.",
        keywords: ["save not working", "favorite not working", "not updating"],
        answer: {
          paragraphs: [
            "Make sure you are signed in, then try the action again. If it still does not update, refresh the page.",
          ],
        },
      },
      {
        id: "no-results",
        question: "I'm seeing no palettes or no search results.",
        keywords: ["no results", "empty", "nothing found", "filters"],
        answer: {
          paragraphs: [
            "Your search or filters may be too narrow. Clear some filters or change your search term, then try again.",
          ],
        },
      },
      {
        id: "preview-mismatch",
        question: "The visualizer preview doesn't match my own site.",
        keywords: ["preview", "mismatch", "different", "render"],
        answer: {
          paragraphs: [
            "Visualizer previews are illustrative. Actual results depend on your own implementation, devices, and display settings, so a preview may not match your final site exactly.",
          ],
        },
      },
    ],
  },
  {
    id: "feedback-support",
    title: "Feedback & Support",
    description: "Report issues, share ideas, and get in touch.",
    questions: [
      {
        id: "submit-feedback",
        question: "How do I submit feedback?",
        keywords: ["feedback", "submit", "send", "report"],
        answer: {
          paragraphs: [
            "Open the Feedback page, choose the category that best describes your message, write your message, and submit it. You can submit feedback signed in or signed out.",
          ],
          links: [{ label: "Go to Feedback", href: "/feedback" }],
        },
      },
      {
        id: "report-bug",
        question: "How do I report a bug?",
        keywords: ["bug", "report", "issue", "problem"],
        answer: {
          paragraphs: [
            "On the Feedback page, choose Report a Bug and describe what happened, including the page URL and the steps you took. This helps us understand and fix the issue.",
          ],
          links: [{ label: "Report a bug", href: "/feedback?type=bug" }],
        },
      },
      {
        id: "request-feature",
        question: "How do I request a feature?",
        keywords: ["feature", "request", "suggestion", "idea"],
        answer: {
          paragraphs: [
            "Choose Request a Feature on the Feedback page and describe the idea you would like to see.",
          ],
          links: [
            { label: "Request a feature", href: "/feedback?type=feature" },
          ],
        },
      },
      {
        id: "contact-support",
        question: "How do I contact support?",
        keywords: ["support", "contact", "email", "help"],
        answer: {
          paragraphs: [
            "If you cannot find an answer here, email us at hello@palettiq.net. Include a clear description of your issue and any relevant details, such as the page you were on and what you expected to happen.",
          ],
          links: [{ label: "Email support", href: "mailto:hello@palettiq.net" }],
        },
      },
    ],
  },
];

function getAnswerText(answer: HelpAnswer): string {
  return [
    ...(answer.paragraphs ?? []),
    ...(answer.steps ?? []),
    ...(answer.bullets ?? []),
    ...(answer.links ?? []).map((link) => link.label),
  ]
    .join(" ")
    .toLowerCase();
}

function matchesQuestion(question: HelpQuestion, query: string): boolean {
  if (!query) return true;

  const haystack = [
    question.question,
    ...(question.keywords ?? []),
    getAnswerText(question.answer),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function HelpCenter() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { user, isAuthenticated } = useAuth();
  const openAuthDialog = useAuthDialogStore((state) => state.openAuthDialog);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return HELP_CATEGORIES.map((category) => ({
      ...category,
      questions: category.questions.filter((question) =>
        matchesQuestion(question, normalizedQuery),
      ),
    })).filter(
      (category) =>
        (activeCategory === "all" || category.id === activeCategory) &&
        category.questions.length > 0,
    );
  }, [normalizedQuery, activeCategory]);

  const totalResults = filteredCategories.reduce(
    (total, category) => total + category.questions.length,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Help Center
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Find answers and helpful guides about discovering color palettes
          through topic pages and Explore, using the visualizer, managing your
          account, and using Palettiq.
        </p>
      </header>

      <div className="space-y-3">
        <InputGroup className="w-full">
          <InputGroupInput
            type="search"
            placeholder="Search help articles..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search help articles"
          />
          <InputGroupAddon>
            <Search className="size-4" />
          </InputGroupAddon>
        </InputGroup>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              activeCategory === "all"
                ? "border-border bg-muted text-foreground"
                : "border-border text-muted-foreground hover:border-transparent hover:bg-muted hover:text-foreground",
            )}
          >
            All topics
          </button>

          {HELP_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setActiveCategory(isActive ? "all" : category.id)
                }
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "border-border bg-muted text-foreground"
                    : "border-border text-muted-foreground hover:border-transparent hover:bg-muted hover:text-foreground",
                )}
              >
                {category.title}
              </button>
            );
          })}
        </div>
      </div>

      {totalResults === 0 ? (
        <div className="space-y-4">
          <EmptyState
            icon={LifeBuoy}
            title="No results found"
            description="Try a different search term or another topic. If you still need help, contact our support team."
          />

          <div className="flex justify-center">
            <Button
              nativeButton={false}
              variant="outline"
              render={<a href="mailto:hello@palettiq.net" />}
            >
              Contact support
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredCategories.map((category) => {
            return (
              <section key={category.id} className="space-y-4">
                <div className="space-y-0.5">
                  <h2 className="text-base font-semibold tracking-tight">
                    {category.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <Accordion multiple>
                  {category.questions.map((question) => (
                    <AccordionItem key={question.id} value={question.id}>
                      <AccordionTrigger>{question.question}</AccordionTrigger>

                      <AccordionContent>
                        {question.answer.paragraphs?.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}

                        {question.answer.steps && (
                          <ol className="mb-4 list-decimal space-y-2 pl-5">
                            {question.answer.steps.map((step, index) => (
                              <li key={index}>{step}</li>
                            ))}
                          </ol>
                        )}

                        {question.answer.bullets && (
                          <ul className="mb-4 list-disc space-y-2 pl-5">
                            {question.answer.bullets.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        )}

                        {question.answer.links && (
                          <div className="flex flex-wrap gap-2">
                            {question.answer.links.map((link) => {
                              if (link.action === "open-auth") {
                                if (isAuthenticated && user) {
                                  return (
                                    <Link
                                      key={link.label}
                                      href={`/a/${user.id}`}
                                      className="rounded-full border px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                                    >
                                      Go to your account
                                    </Link>
                                  );
                                }

                                return (
                                  <button
                                    key={link.label}
                                    type="button"
                                    onClick={openAuthDialog}
                                    className="rounded-full border px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                                  >
                                    {link.label}
                                  </button>
                                );
                              }

                              if (!link.href) return null;

                              return (
                                <Link
                                  key={link.href + link.label}
                                  href={link.href}
                                  className="rounded-full border px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                                >
                                  {link.label}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            );
          })}
        </div>
      )}

      <section className="space-y-3 rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-tight">
          Still need help?
        </h2>

        <p className="text-sm leading-relaxed text-muted-foreground">
          If you cannot find what you need, email us and describe your issue
          clearly. Include the page you were on, what you expected to happen, and
          what happened instead, so we can help you faster.
        </p>

        <Button
          nativeButton={false}
          render={<a href="mailto:hello@palettiq.net" />}
        >
          Email hello@palettiq.net
        </Button>
      </section>
    </div>
  );
}
