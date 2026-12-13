export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  coverImage: string;
  readingTime: number;
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  // Color Theory & Fundamentals
  {
    slug: "color-theory-in-design",
    title: "Color Theory in Design: A Complete Beginner's Guide",
    description:
      "Learn the fundamentals of color theory, understand how colors interact, and discover how to use color effectively in your design projects.",
    category: "Color Theory",
    author: "Palettiq Team",
    publishedAt: "2026-07-19",
    updatedAt: "2026-10-28",
    coverImage: "/blog/color-theory-in-design.webp",
    readingTime: 8,
    tags: ["Color Theory", "Design", "Beginner"],
  },
  {
    slug: "color-wheel-explained",
    title: "The Color Wheel Explained: How to Choose Colors That Work Together",
    description:
      "Understand the color wheel, explore color relationships, and learn practical ways to choose harmonious colors for your designs.",
    category: "Color Theory",
    author: "Palettiq Team",
    publishedAt: "2026-10-07",
    updatedAt: "2026-11-04",
    coverImage: "/blog/color-wheel-explained.webp",
    readingTime: 7,
    tags: ["Color Wheel", "Color Combinations", "Design"],
  },
  {
    slug: "color-harmony-guide",
    title:
      "Understanding Color Harmony: Complementary, Analogous, Triadic & More",
    description:
      "Explore complementary, analogous, triadic, split-complementary, and other color harmony techniques with practical design examples.",
    category: "Color Theory",
    author: "Palettiq Team",
    publishedAt: "2026-07-18",
    updatedAt: "2026-11-12",
    coverImage: "/blog/color-harmony-guide.webp",
    readingTime: 9,
    tags: ["Color Harmony", "Color Theory", "Color Schemes"],
  },
  {
    slug: "warm-vs-cool-colors",
    title: "Warm vs. Cool Colors: How to Use Them in Design",
    description:
      "Discover the differences between warm and cool colors and learn how color temperature influences visual balance, mood, and design.",
    category: "Color Theory",
    author: "Palettiq Team",
    publishedAt: "2026-07-09",
    updatedAt: "2026-10-21",
    coverImage: "/blog/warm-vs-cool-colors.webp",
    readingTime: 6,
    tags: ["Warm Colors", "Cool Colors", "Color Temperature"],
  },
  {
    slug: "create-balanced-color-palette",
    title: "How to Create a Balanced Color Palette for Any Design Project",
    description:
      "Learn how to select, combine, and balance colors to create cohesive palettes for websites, branding, and digital interfaces.",
    category: "Color Theory",
    author: "Palettiq Team",
    publishedAt: "2026-10-09",
    updatedAt: "2026-10-28",
    coverImage: "/blog/create-balanced-color-palette.webp",
    readingTime: 8,
    tags: ["Color Palette", "Color Balance", "Design Guide"],
  },

  // Color Psychology & Meaning
  {
    slug: "color-psychology-in-design",
    title: "Color Psychology in Design: How Colors Influence Human Emotions",
    description:
      "Explore the psychology of color and understand how visual color choices can influence perception, emotions, and user experiences.",
    category: "Color Psychology",
    author: "Palettiq Team",
    publishedAt: "2026-10-12",
    updatedAt: "2026-11-02",
    coverImage: "/blog/color-psychology-in-design.webp",
    readingTime: 9,
    tags: ["Color Psychology", "Emotions", "Design"],
  },
  {
    slug: "color-meanings-and-symbolism",
    title: "What Do Colors Mean? A Complete Guide to Color Symbolism",
    description:
      "Discover common color meanings and symbolism across different cultures, contexts, and design applications.",
    category: "Color Psychology",
    author: "Palettiq Team",
    publishedAt: "2026-10-15",
    updatedAt: "2026-11-10",
    coverImage: "/blog/color-meanings-and-symbolism.webp",
    readingTime: 10,
    tags: ["Color Meaning", "Color Symbolism", "Psychology"],
  },
  {
    slug: "psychology-of-blue",
    title: "The Psychology of Blue: Why Brands and Websites Use Blue",
    description:
      "Explore the associations of blue in design, its role in brand identity, and how different shades can communicate different messages.",
    category: "Color Psychology",
    author: "Palettiq Team",
    publishedAt: "2026-07-12",
    updatedAt: "2026-11-05",
    coverImage: "/blog/psychology-of-blue.webp",
    readingTime: 6,
    tags: ["Blue", "Color Psychology", "Branding"],
  },
  {
    slug: "choose-brand-colors",
    title: "How to Choose Brand Colors That Connect With Your Target Audience",
    description:
      "Learn how to select brand colors based on audience expectations, brand personality, visual identity, and market positioning.",
    category: "Color Psychology",
    author: "Palettiq Team",
    publishedAt: "2026-10-19",
    updatedAt: "2026-11-06",
    coverImage: "/blog/choose-brand-colors.webp",
    readingTime: 8,
    tags: ["Brand Colors", "Brand Identity", "Color Strategy"],
  },
  {
    slug: "color-psychology-in-branding",
    title:
      "Color Psychology in Branding: How to Build a Memorable Brand Identity",
    description:
      "Understand how color choices contribute to brand recognition, consistency, positioning, and memorable visual identities.",
    category: "Color Psychology",
    author: "Palettiq Team",
    publishedAt: "2026-10-21",
    updatedAt: "2026-11-14",
    coverImage: "/blog/color-psychology-in-branding.webp",
    readingTime: 9,
    tags: ["Branding", "Brand Identity", "Color Psychology"],
  },

  // UI/UX & Website Color Design
  {
    slug: "choose-website-color-palette",
    title: "How to Choose the Perfect Color Palette for Your Website",
    description:
      "A practical guide to choosing website colors that support your brand, improve visual hierarchy, and create a consistent user experience.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-10-24",
    updatedAt: "2026-11-18",
    coverImage: "/blog/choose-website-color-palette.webp",
    readingTime: 9,
    tags: ["Website Design", "Color Palette", "UI Design"],
  },
  {
    slug: "best-website-color-schemes",
    title: "Best Website Color Schemes for Modern Web Design",
    description:
      "Explore nine real website color schemes with exact HEX values, UI role assignments, practical use cases, and contrast checks for modern web design.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-25",
    coverImage: "/blog/best-website-color-schemes.webp",
    readingTime: 14,
    tags: ["Website Color Schemes", "Web Design", "UI Design"],
  },
  {
    slug: "build-ui-color-system",
    title: "How to Build a Professional UI Color System From Scratch",
    description:
      "Learn how to organize color roles, semantic tokens, surface colors, text colors, and interaction states into a scalable UI color system.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-23",
    coverImage: "/blog/build-ui-color-system.webp",
    readingTime: 12,
    tags: ["UI Color System", "Design Systems", "UI Design"],
  },
  {
    slug: "ui-color-roles-explained",
    title: "Primary, Secondary, Accent & Neutral Colors: A UI Design Guide",
    description:
      "Understand the purpose of primary, secondary, accent, and neutral colors and learn how to assign them meaningful roles in interfaces.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-11-07",
    updatedAt: "2026-11-19",
    coverImage: "/blog/ui-color-roles-explained.webp",
    readingTime: 7,
    tags: ["UI Colors", "Color Roles", "Interface Design"],
  },
  {
    slug: "dark-mode-color-design",
    title: "How to Use Colors Effectively in Dark Mode UI Design",
    description:
      "Discover how to build comfortable dark interfaces using appropriate surfaces, text colors, contrast, and accent colors.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-26",
    coverImage: "/blog/dark-mode-color-design.webp",
    readingTime: 8,
    tags: ["Dark Mode", "UI Design", "Color Systems"],
  },
  {
    slug: "common-ui-color-mistakes",
    title: "10 Common Color Mistakes in UI Design and How to Avoid Them",
    description:
      "Identify common color mistakes in digital interfaces and learn practical ways to improve consistency, readability, and visual hierarchy.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-11-12",
    updatedAt: "2026-11-30",
    coverImage: "/blog/common-ui-color-mistakes.webp",
    readingTime: 9,
    tags: ["UI Design", "Design Mistakes", "Color Tips"],
  },
  {
    slug: "accessible-colors-for-ux",
    title: "How to Choose Accessible Colors for Better User Experience",
    description:
      "Learn how to select accessible color combinations that improve readability, usability, and inclusivity across digital experiences.",
    category: "UI/UX Design",
    author: "Palettiq Team",
    publishedAt: "2026-07-16",
    updatedAt: "2026-11-18",
    coverImage: "/blog/accessible-colors-for-ux.webp",
    readingTime: 9,
    tags: ["Accessibility", "UX Design", "Color Contrast"],
  },

  // Practical Color Guides & Tutorials
  {
    slug: "create-color-palette-from-image",
    title: "How to Create a Color Palette From an Image",
    description:
      "Learn how to extract dominant colors from photographs and use them to build cohesive palettes for your design projects.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-07-16",
    updatedAt: "2026-10-30",
    coverImage: "/blog/create-color-palette-from-image.webp",
    readingTime: 7,
    tags: ["Image Colors", "Color Extraction", "Tutorial"],
  },
  {
    slug: "choose-five-color-palette",
    title: "How to Choose the Perfect 5-Color Palette for Your Website",
    description:
      "Discover a practical approach to selecting five complementary website colors and assigning each color a clear design purpose.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-11-27",
    updatedAt: "2026-12-08",
    coverImage: "/blog/choose-five-color-palette.webp",
    readingTime: 7,
    tags: ["Five Colors", "Website Design", "Color Palette"],
  },
  {
    slug: "how-to-match-colors-in-design",
    title: "How to Match Colors in Design: Practical Techniques That Work",
    description:
      "Explore practical techniques for matching colors using hue, saturation, brightness, temperature, and visual relationships.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-09",
    coverImage: "/blog/how-to-match-colors-in-design.webp",
    readingTime: 8,
    tags: ["Color Matching", "Color Theory", "Design Tips"],
  },
  {
    slug: "color-contrast-for-readability",
    title: "How to Use Color Contrast to Make Your Designs More Readable",
    description:
      "Understand visual contrast and learn how to combine foreground and background colors for clearer, more readable designs.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-07-13",
    updatedAt: "2026-11-08",
    coverImage: "/blog/color-contrast-for-readability.webp",
    readingTime: 7,
    tags: ["Color Contrast", "Readability", "Design"],
  },
  {
    slug: "test-color-palette-in-website",
    title: "How to Test a Color Palette in a Real Website Before Launching",
    description:
      "Learn why testing colors in realistic website layouts matters and how to evaluate palette consistency across different UI elements.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-10",
    coverImage: "/blog/test-color-palette-in-website.webp",
    readingTime: 8,
    tags: ["Palette Testing", "Website Visualization", "UI Design"],
  },
  {
    slug: "color-palettes-data-visualization",
    title:
      "Color Palettes for Data Visualization: How to Choose Colors for Charts and Graphs",
    description:
      "Learn how to choose effective color palettes for data visualization, distinguish categories, represent numerical values, highlight important insights, and make charts and graphs easier to understand.",
    category: "Color Tutorials",
    author: "Palettiq Team",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-11",
    coverImage: "/blog/color-palettes-data-visualization.webp",
    readingTime: 11,
    tags: [
      "Data Visualization",
      "Chart Colors",
      "Color Palettes",
      "Data Design",
    ],
  },

  // Color Trends & Inspiration
  {
    slug: "2026-color-trends",
    title: "2026 Color Trends: The Colors Shaping Modern Web Design",
    description:
      "Explore six 2026 color directions—soft neutrals, transformative teal, saturated color, earthy clay, calm blues, and expressive accents—with practical website palettes and contrast checks.",
    category: "Color Trends",
    author: "Palettiq Team",
    publishedAt: "2026-11-17",
    updatedAt: "2026-12-02",
    coverImage: "/blog/2026-color-trends.webp",
    readingTime: 13,
    tags: [
      "2026 Color Trends",
      "Web Design",
      "Website Color Trends",
      "UI Design",
    ],
  },
  {
    slug: "bold-color-trends",
    title:
      "The Return of Bold Colors: How Vibrant Palettes Are Changing Web Design",
    description:
      "Learn how bold colors and vibrant palettes are changing web design, with six real Palettiq palettes, practical UI roles, contrast checks, and tips for using saturated color without losing hierarchy.",
    category: "Color Trends",
    author: "Palettiq Team",
    publishedAt: "2026-11-19",
    updatedAt: "2026-12-04",
    coverImage: "/blog/bold-color-trends.webp",
    readingTime: 15,
    tags: [
      "Bold Colors in Web Design",
      "Vibrant Palettes",
      "Web Design",
      "UI Design",
    ],
  },
  {
    slug: "minimalist-color-palettes",
    title: "Minimalist Color Palettes: How to Design With Fewer Colors",
    description:
      "Learn how to design with fewer colors using neutral foundations, restrained accents, eight real Palettiq palettes, practical hierarchy techniques, and contrast checks.",
    category: "Color Trends",
    author: "Palettiq Team",
    publishedAt: "2026-11-21",
    updatedAt: "2026-12-05",
    coverImage: "/blog/minimalist-color-palettes.webp",
    readingTime: 15,
    tags: [
      "Minimalist Color Palettes",
      "Minimalist Web Design",
      "Neutral Colors",
      "Web Design",
    ],
  },
  {
    slug: "earthy-color-palettes",
    title: "Earthy Color Palettes: How to Use Natural Tones in Modern Design",
    description:
      "Learn how to use earthy color palettes in modern design, with eight real Palettiq palettes, practical website roles, warm and cool natural tones, and contrast checks.",
    category: "Color Trends",
    author: "Palettiq Team",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-07",
    coverImage: "/blog/earthy-color-palettes.webp",
    readingTime: 17,
    tags: [
      "Earthy Color Palettes",
      "Natural Color Palettes",
      "Earth Tones",
      "Web Design",
    ],
  },

  // Accessibility & Advanced Color Design
  {
    slug: "wcag-color-contrast-guide",
    title: "WCAG Color Contrast Explained: A Practical Guide for Designers",
    description:
      "Understand WCAG contrast requirements, accessibility principles, and how to create more readable color combinations for digital products.",
    category: "Accessibility",
    author: "Palettiq Team",
    publishedAt: "2026-07-17",
    updatedAt: "2026-11-21",
    coverImage: "/blog/wcag-color-contrast-guide.webp",
    readingTime: 10,
    tags: ["WCAG", "Accessibility", "Contrast"],
  },
  {
    slug: "color-contrast-ratio",
    title: "Color Contrast Ratio: How to Calculate and Improve It",
    description:
      "Learn what color contrast ratios mean, how they are calculated, and how to improve combinations that fail accessibility checks.",
    category: "Accessibility",
    author: "Palettiq Team",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-12",
    coverImage: "/blog/color-contrast-ratio.webp",
    readingTime: 8,
    tags: ["Contrast Ratio", "WCAG", "Accessibility"],
  },
  {
    slug: "light-and-dark-color-themes",
    title: "How to Create a Consistent Light and Dark Color Theme for Your UI",
    description:
      "Discover how to design matching light and dark themes using semantic color tokens, surface relationships, and accessible contrast.",
    category: "Accessibility",
    author: "Palettiq Team",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-12",
    coverImage: "/blog/light-and-dark-color-themes.webp",
    readingTime: 10,
    tags: ["Light Mode", "Dark Mode", "Design Systems"],
  },
];
