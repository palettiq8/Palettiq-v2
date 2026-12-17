import type {
  PaletteLandingCategoryKey,
  PaletteLandingConfig,
  PaletteLandingSelection,
} from "@/lib/palette-landings";

interface TermCopy {
  summary: string;
  designUse: string;
}

interface CategoryCopy {
  title: (value: string) => string;
  heading: (value: string) => string;
  breadcrumb: (value: string) => string;
  introLead: (value: string) => string;
  metaLead: (value: string) => string;
}

const CATEGORY_COPY: Record<PaletteLandingCategoryKey, CategoryCopy> = {
  color: {
    title: (value) => `${value} Color Palettes`,
    heading: (value) => `${value} color palettes`,
    breadcrumb: (value) => `${value} color palettes`,
    introLead: (value) =>
      `${value} color palettes start with a recognizable hue family and give you a focused way to compare related color decisions.`,
    metaLead: (value) => `Explore ${value.toLowerCase()} color palettes with Palettiq.`,
  },
  harmony: {
    title: (value) => `${value} Color Harmony Palettes`,
    heading: (value) => `${value} color harmony palettes`,
    breadcrumb: (value) => `${value} color harmony palettes`,
    introLead: (value) =>
      `${value} color harmony palettes use a defined relationship between hues to create a coherent color story.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} color harmony palettes with Palettiq.`,
  },
  mood: {
    title: (value) => `${value} Mood Color Palettes`,
    heading: (value) => `${value} mood color palettes`,
    breadcrumb: (value) => `${value} mood color palettes`,
    introLead: (value) =>
      `${value} mood palettes describe a visual direction rather than a single hue, giving you a useful starting point when the feeling of an interface matters.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} mood color palettes with Palettiq.`,
  },
  style: {
    title: (value) => `${value} Style Color Palettes`,
    heading: (value) => `${value} style color palettes`,
    breadcrumb: (value) => `${value} style color palettes`,
    introLead: (value) =>
      `${value} style palettes translate a visual design language into color choices that can be carried across a brand or interface.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} style color palettes with Palettiq.`,
  },
  temperature: {
    title: (value) => `${value} Color Palettes`,
    heading: (value) => `${value} color palettes`,
    breadcrumb: (value) => `${value} color palettes`,
    introLead: (value) =>
      `${value} palettes are organized around color temperature and the balance between hue, neutral structure, and contrast.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} color palettes with Palettiq.`,
  },
  industry: {
    title: (value) => `${value} Industry Color Palettes`,
    heading: (value) => `${value} industry color palettes`,
    breadcrumb: (value) => `${value} industry color palettes`,
    introLead: (value) =>
      `${value} industry palettes respond to the practical color needs of that sector, from product pages and dashboards to service content and customer actions.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} industry color palettes with Palettiq.`,
  },
  "use-case": {
    title: (value) => `Color Palettes for ${value}`,
    heading: (value) => `Color palettes for ${value}`,
    breadcrumb: (value) => `Palettes for ${value}`,
    introLead: (value) =>
      `${value} palettes are selected around the interface patterns, content density, and interaction needs of that format.`,
    metaLead: (value) =>
      `Explore ${value} color palettes with Palettiq.`,
  },
  mode: {
    title: (value) => `${value} Mode Color Palettes`,
    heading: (value) => `${value} mode color palettes`,
    breadcrumb: (value) => `${value} mode color palettes`,
    introLead: (value) =>
      `${value} mode palettes start with the surface and contrast constraints of an interface appearance rather than a single accent color.`,
    metaLead: (value) =>
      `Explore ${value.toLowerCase()} mode color palettes with Palettiq.`,
  },
};

const TERM_COPY: Record<
  PaletteLandingCategoryKey,
  Record<string, TermCopy>
> = {
  color: {
    Black: {
      summary:
        "Black-led palettes use a deep neutral as the strongest anchor, often balanced by white, gray, or a small accent.",
      designUse:
        "They can suit high-contrast interfaces, editorial layouts, premium-looking surfaces, and dark backgrounds where text and controls need clear separation.",
    },
    White: {
      summary:
        "White-led palettes rely on open, light surfaces and subtle neutral contrast.",
      designUse:
        "They are useful for airy websites, clean dashboards, retail layouts, and interfaces where content needs room to breathe.",
    },
    Gray: {
      summary:
        "Gray palettes build on neutral midtones, from soft silver to charcoal.",
      designUse:
        "They work well as structural interface colors, supporting backgrounds, borders, inactive states, and layouts that let accent colors stand out.",
    },
    Red: {
      summary:
        "Red palettes bring a warm, high-attention hue into the design.",
      designUse:
        "They are often used for emphasis, calls to action, error states, food and entertainment contexts, and brands that need a confident focal point.",
    },
    Orange: {
      summary:
        "Orange palettes balance warmth and visibility with a hue that sits between red and yellow.",
      designUse:
        "They work for energetic accents, food and lifestyle brands, playful products, and friendly calls to action.",
    },
    Yellow: {
      summary:
        "Yellow palettes introduce a bright, luminous accent that can shift from soft cream to strong citrus.",
      designUse:
        "They are useful for highlights, warnings, cheerful consumer interfaces, and warm backgrounds; pair them with dark text where contrast is needed.",
    },
    Lime: {
      summary:
        "Lime palettes sit between green and yellow, combining fresh energy with a strong chromatic accent.",
      designUse:
        "They can add vitality to technology, sport, lifestyle, and playful interfaces when used with enough neutral structure.",
    },
    Green: {
      summary:
        "Green palettes span fresh foliage tones, muted sage, and deep forest shades.",
      designUse:
        "They are commonly used for success states, environmental and wellness themes, finance, and balanced accents alongside neutral surfaces.",
    },
    Cyan: {
      summary:
        "Cyan palettes use blue-green hues that feel crisp, cool, and technical.",
      designUse:
        "They work in dashboards, data displays, healthcare, developer tools, and modern product interfaces that need a clear accent.",
    },
    Blue: {
      summary:
        "Blue palettes range from pale sky tones to deep navy and can support both calm surfaces and strong emphasis.",
      designUse:
        "They are widely used in technology, finance, healthcare, and corporate interfaces because blue supports clear structure and familiar interactive conventions.",
    },
    Indigo: {
      summary:
        "Indigo palettes combine blue depth with a violet edge.",
      designUse:
        "They work for technology products, night-mode interfaces, editorial layouts, and brands that want a deeper alternative to standard blue.",
    },
    Violet: {
      summary:
        "Violet palettes move toward purple with cooler, more electric tones.",
      designUse:
        "They suit creative tools, entertainment, beauty, and modern interfaces that need a distinctive accent without becoming fully purple.",
    },
    Purple: {
      summary:
        "Purple palettes range from soft lavender to rich plum and deep aubergine.",
      designUse:
        "They work in beauty, culture, luxury, and creative contexts, as well as focused digital products that need a memorable accent.",
    },
    Pink: {
      summary:
        "Pink palettes cover soft blush through saturated magenta.",
      designUse:
        "They are common in beauty, fashion, lifestyle, and playful interfaces; soften them with neutrals or sharpen them with dark contrast.",
    },
    Brown: {
      summary:
        "Brown palettes draw from earth, wood, coffee, and clay tones.",
      designUse:
        "They are useful for food, hospitality, craft, interiors, and organic product branding; pair them with light neutrals for clarity.",
    },
  },
  harmony: {
    Monochromatic: {
      summary:
        "Monochromatic palettes use one base hue across tints, shades, and tones.",
      designUse:
        "They make hierarchy easier to control because the palette stays visually related; contrast comes from lightness and saturation rather than new hues.",
    },
    Analogous: {
      summary:
        "Analogous palettes use neighboring hues on the color wheel.",
      designUse:
        "They create a cohesive, gradual color story for interfaces that need variety without sharp hue jumps.",
    },
    Complementary: {
      summary:
        "Complementary palettes pair opposite hues for strong contrast.",
      designUse:
        "Use one hue as the dominant surface and the other as a controlled accent, especially for calls to action or focal data.",
    },
    "Split Complementary": {
      summary:
        "Split-complementary palettes pair a base hue with the two hues beside its opposite.",
      designUse:
        "They keep contrast while offering more balance than a direct complementary pair, which can be useful for layered interfaces.",
    },
    Triadic: {
      summary:
        "Triadic palettes use three hues spaced evenly around the color wheel.",
      designUse:
        "They need clear role assignment—one dominant, one support, one accent—so the three colors do not compete in dense interfaces.",
    },
    Achromatic: {
      summary:
        "Achromatic palettes rely on black, white, and gray without a dominant hue.",
      designUse:
        "They support typography-led layouts, minimal interfaces, and neutral foundations that can be paired with a single accent.",
    },
  },
  mood: {
    Calm: {
      summary:
        "Calm palettes favor restrained saturation, soft contrast, and a measured number of hues.",
      designUse:
        "They suit reading-focused pages, wellness products, settings screens, and interfaces where users need a low-distraction environment.",
    },
    Peaceful: {
      summary:
        "Peaceful palettes use gentle transitions and unforced contrast between colors.",
      designUse:
        "They work well for content-heavy sites, hospitality, wellness, and calm onboarding flows.",
    },
    Cozy: {
      summary:
        "Cozy palettes lean on warm neutrals, muted textures, and comfortable contrast.",
      designUse:
        "They fit home, food, lifestyle, and editorial experiences that should feel inviting rather than clinical.",
    },
    Cheerful: {
      summary:
        "Cheerful palettes use brighter accents and friendly contrast.",
      designUse:
        "They are useful for consumer products, education, events, and playful onboarding where energy is appropriate.",
    },
    Playful: {
      summary:
        "Playful palettes combine lively accents, varied hues, and less rigid contrast.",
      designUse:
        "They can work in games, creative tools, youth-oriented products, and interactive features that benefit from personality.",
    },
    Elegant: {
      summary:
        "Elegant palettes favor restrained contrast, refined neutrals, and deliberate accents.",
      designUse:
        "They suit fashion, beauty, hospitality, portfolios, and polished interfaces that need visual confidence without excess.",
    },
    Romantic: {
      summary:
        "Romantic palettes often use soft warm tones, blush, and gentle contrast.",
      designUse:
        "They fit weddings, beauty, lifestyle, greeting and event pages; keep text contrast strong for readability.",
    },
    Moody: {
      summary:
        "Moody palettes use deeper values, reduced brightness, and dramatic contrast.",
      designUse:
        "They work for night-mode products, entertainment, editorial narratives, and brands that want atmosphere over brightness.",
    },
  },
  style: {
    Minimalist: {
      summary:
        "Minimalist palettes reduce hue variety and rely on a small, purposeful set of neutrals and accents.",
      designUse:
        "They support content-first layouts, generous whitespace, clear typography, and interfaces where hierarchy should be immediately legible.",
    },
    Modern: {
      summary:
        "Modern palettes combine clean neutrals with confident accent colors and clear contrast.",
      designUse:
        "They fit contemporary websites, SaaS products, portfolios, and interfaces that need to feel current without becoming trend-dependent.",
    },
    Contemporary: {
      summary:
        "Contemporary palettes balance fresh color choices with restrained interface roles.",
      designUse:
        "They suit product marketing, editorial layouts, and digital experiences that want current character while staying usable.",
    },
    Vintage: {
      summary:
        "Vintage palettes draw on faded warmth, aged neutrals, and nostalgic contrast.",
      designUse:
        "They fit food, fashion, editorial, and lifestyle brands; maintain readable text contrast when using muted colors.",
    },
    Retro: {
      summary:
        "Retro palettes use recognizable period-inspired color pairings and higher-contrast accents.",
      designUse:
        "They suit entertainment, events, packaging, and playful brand experiences where a distinct era reference helps.",
    },
    "Mid-century": {
      summary:
        "Mid-century palettes pair warm neutrals with saturated accents inspired by mid-20th-century design.",
      designUse:
        "They work for interiors, food and lifestyle brands, editorial illustration, and interfaces that need warmth with structure.",
    },
    "Art Deco": {
      summary:
        "Art Deco palettes combine rich darks, metallic-feeling accents, and high-contrast geometry.",
      designUse:
        "They fit luxury, hospitality, events, and editorial contexts; use strong hierarchy so ornamental color does not overwhelm content.",
    },
    Scandinavian: {
      summary:
        "Scandinavian palettes favor light neutrals, natural tones, and restrained accents.",
      designUse:
        "They support calm, functional interfaces, home and lifestyle brands, and layouts where clarity and warmth need to coexist.",
    },
    Japandi: {
      summary:
        "Japandi palettes combine Japanese restraint with Scandinavian warmth through muted naturals and low-saturation contrast.",
      designUse:
        "They suit interiors, wellness, craft, and thoughtful product sites that prioritize calm, material balance, and clarity.",
    },
    Luxury: {
      summary:
        "Luxury palettes use deep neutrals, refined warm or metallic accents, and controlled contrast.",
      designUse:
        "They fit premium fashion, hospitality, jewelry, and editorial experiences; keep text contrast strong even when the palette is restrained.",
    },
  },
  temperature: {
    Warm: {
      summary:
        "Warm palettes lean toward red, orange, yellow, and warm neutrals.",
      designUse:
        "They can make consumer, food, hospitality, and lifestyle interfaces feel more inviting; balance them with neutral surfaces for readability.",
    },
    Cool: {
      summary:
        "Cool palettes lean toward blue, cyan, green, and cool neutrals.",
      designUse:
        "They support technology, healthcare, finance, and data-heavy products that benefit from a composed visual atmosphere.",
    },
    Neutral: {
      summary:
        "Neutral palettes keep hue influence low and rely on balanced grays, creams, and muted naturals.",
      designUse:
        "They provide a flexible base for content-led interfaces, allowing accents, imagery, or typography to carry the visual identity.",
    },
  },
  industry: {
    Technology: {
      summary:
        "Technology palettes combine clear neutrals with blue, cyan, or violet accents.",
      designUse:
        "They need to support dashboards, product pages, and dense interface states without letting accent colors overpower the content.",
    },
    SaaS: {
      summary:
        "SaaS palettes balance brand accents with neutral surfaces for frequent daily use.",
      designUse:
        "They should keep navigation, forms, tables, and status states legible across long sessions and multiple screen sizes.",
    },
    Fintech: {
      summary:
        "Fintech palettes combine trust-oriented neutrals with controlled accent colors and strong contrast.",
      designUse:
        "They need to make numbers, states, and actions clear while avoiding decorative color that distracts from financial information.",
    },
    Healthcare: {
      summary:
        "Healthcare palettes favor calm neutrals, clear contrast, and restrained accent colors.",
      designUse:
        "They support patient-facing information, scheduling, records, and service pages where readability is essential.",
    },
    Beauty: {
      summary:
        "Beauty palettes often use soft neutrals, warm accents, and refined contrast.",
      designUse:
        "They fit product discovery, editorial content, and commerce experiences where imagery and brand character lead.",
    },
    Fashion: {
      summary:
        "Fashion palettes mix editorial neutrals with seasonal accents and strong image compatibility.",
      designUse:
        "They need to support product grids, lookbooks, and campaign pages without competing with photography.",
    },
    Luxury: {
      summary:
        "Luxury industry palettes favor deep neutrals, restrained accents, and precise contrast.",
      designUse:
        "They suit premium retail, hospitality, jewelry, and service brands where restraint supports a polished experience.",
    },
    Environment: {
      summary:
        "Environment palettes draw on greens, blues, earth tones, and natural neutrals.",
      designUse:
        "They suit sustainability, conservation, energy, and outdoor-focused products while keeping content readable and grounded.",
    },
    "Real Estate": {
      summary:
        "Real Estate palettes often use warm neutrals, muted greens, and dependable blue accents.",
      designUse:
        "They fit listing pages, property tours, agent profiles, and local service sites where imagery and clarity need support.",
    },
    "Food and Beverage": {
      summary:
        "Food and Beverage palettes use warm, appetizing accents balanced by clean neutrals.",
      designUse:
        "They work across menus, packaging, ordering flows, and restaurant sites where product imagery must stay prominent.",
    },
    Restaurant: {
      summary:
        "Restaurant palettes combine inviting warmth with enough contrast for menus, hours, and booking actions.",
      designUse:
        "They suit hospitality websites, online menus, and reservation flows that need atmosphere and practical clarity.",
    },
    Education: {
      summary:
        "Education palettes balance approachable color with clear structure and readable contrast.",
      designUse:
        "They fit course catalogs, learning dashboards, and institutional pages used by varied audiences.",
    },
    Gaming: {
      summary:
        "Gaming palettes can use saturated accents, dark surfaces, and dramatic value contrast.",
      designUse:
        "They suit game landing pages, communities, and entertainment products; keep essential controls and text readable against active backgrounds.",
    },
  },
  "use-case": {
    Website: {
      summary:
        "Website palettes need to support navigation, content hierarchy, calls to action, and long scrolling sessions.",
      designUse:
        "They should work across hero areas, cards, forms, and footers while maintaining readable text and clear interactive states.",
    },
    "Landing Page": {
      summary:
        "Landing Page palettes focus attention on a single message and conversion path.",
      designUse:
        "They need a controlled accent system, clear contrast, and enough restraint to keep the primary action obvious.",
    },
    "Web App": {
      summary:
        "Web App palettes support repeated use across navigation, forms, tables, dialogs, and data views.",
      designUse:
        "They should keep neutral surfaces stable and reserve stronger color for hierarchy, status, and actions.",
    },
    "Mobile App": {
      summary:
        "Mobile App palettes must work on small screens, varied brightness, and touch-driven controls.",
      designUse:
        "They need reliable contrast, clear active states, and restrained accents that do not overwhelm compact content.",
    },
    Dashboard: {
      summary:
        "Dashboard palettes prioritize legibility for metrics, charts, tables, and status indicators.",
      designUse:
        "They should provide clear surface levels and a controlled chart palette without turning the screen into competing accents.",
    },
    "E-commerce Store": {
      summary:
        "E-commerce Store palettes support product imagery, browsing, pricing, and checkout actions.",
      designUse:
        "They need neutral product backdrops, clear price and availability states, and an accent that guides purchase actions.",
    },
    Branding: {
      summary:
        "Branding palettes define a recognizable color system across identity, marketing, and product touchpoints.",
      designUse:
        "They should establish roles for primary, supporting, and neutral colors while remaining practical in real interfaces.",
    },
    "Data Visualization": {
      summary:
        "Data Visualization palettes need categorical distinction without losing readability in charts and legends.",
      designUse:
        "They should keep series colors distinguishable, use neutral structure for axes and labels, and avoid relying on hue alone for meaning.",
    },
  },
  mode: {
    Light: {
      summary:
        "Light mode palettes use bright surfaces, darker text, and accents tuned for high readability.",
      designUse:
        "They suit content-heavy pages, forms, dashboards, and daytime browsing where clarity is the priority.",
    },
    Dark: {
      summary:
        "Dark mode palettes use deep surfaces, lighter text, and carefully restrained accents.",
      designUse:
        "They suit media, developer tools, gaming, and evening use; contrast and elevation must remain visible without glare.",
    },
  },
};

const PRODUCT_SENTENCE =
  "Palettiq lets you browse matching palettes and preview their colors in realistic website, dashboard, e-commerce, and mobile layouts.";

function getTermCopy(selection: PaletteLandingSelection): TermCopy {
  const copy = TERM_COPY[selection.category]?.[selection.value];

  if (!copy) {
    throw new Error(
      `Missing landing page copy for ${selection.category}: ${selection.value}.`,
    );
  }

  return copy;
}

export interface PaletteLandingContent {
  title: string;
  heading: string;
  description: string;
  intro: string;
  context: string;
  breadcrumbLabel: string;
}

export function getPaletteLandingContent(
  landing: PaletteLandingConfig,
): PaletteLandingContent {
  if (landing.kind === "primary") {
    const selection = landing.selections[0];
    const categoryCopy = CATEGORY_COPY[selection.category];
    const termCopy = getTermCopy(selection);
    const title = categoryCopy.title(selection.value);

    return {
      title,
      heading: categoryCopy.heading(selection.value),
      description: `${categoryCopy.metaLead(selection.value)} ${termCopy.summary}`,
      intro: `${categoryCopy.introLead(selection.value)} ${termCopy.summary}`,
      context: `${termCopy.designUse} ${PRODUCT_SENTENCE}`,
      breadcrumbLabel: categoryCopy.breadcrumb(selection.value),
    };
  }

  const [first, second] = landing.selections;
  const firstCopy = getTermCopy(first);
  const secondCopy = getTermCopy(second);
  const title = `${first.value} and ${second.value} Color Palettes`;

  return {
    title,
    heading: `${first.value} and ${second.value} color palettes`,
    description: `Explore ${first.value.toLowerCase()} and ${second.value.toLowerCase()} color palettes with Palettiq. ${firstCopy.summary}`,
    intro: `This page brings together ${first.value} palettes with a ${second.value.toLowerCase()} direction. ${firstCopy.summary} ${secondCopy.summary}`,
    context: `${firstCopy.designUse} ${secondCopy.designUse} ${PRODUCT_SENTENCE}`,
    breadcrumbLabel: `${first.value} and ${second.value} color palettes`,
  };
}
