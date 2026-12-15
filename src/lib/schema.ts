/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (forms, menu browser, cart), so keep it
 * free of heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

/** Internal path ("/story"), in-page anchor ("#contact"), or absolute http(s)/mailto/tel URL. */
export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

/** Image path in /public (starts with "/") or an absolute https URL. */
export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const DIETARY_TYPES = ["veg", "non-veg", "eggless"] as const;
export const MENU_TAGS = ["bestseller", "spicy", "new", "chefs-special", "sugar-free"] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(), // "" is allowed for purely decorative images
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* Section keys (reorderable per page from site.json)                         */
/* -------------------------------------------------------------------------- */

export const SHARED_SECTION_KEYS = [
  "trustBadges",
  "featuredMenu",
  "offersBand",
  "storyPreview",
  "stats",
  "testimonials",
  "galleryPreview",
  "locationsPreview",
  "faq",
  "cta",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

const sectionsSchema = <T extends readonly [string, ...string[]]>(pageKeys: T) =>
  z.array(z.enum([...SHARED_SECTION_KEYS, ...pageKeys] as [string, ...string[]])).min(1);

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

export const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  video: z.strictObject({
    play: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  closedBanner: z.strictObject({
    closedPrefix: text,
    closedMessage: text,
    openLabel: text,
    orderCta: text,
  }),
  dietary: z.strictObject({
    veg: text,
    "non-veg": text,
    eggless: text,
    all: text,
  }),
  badges: z.strictObject({
    bestseller: text,
    spicy: text,
    new: text,
    "chefs-special": text,
    "sugar-free": text,
  }),
  deliveryMode: z.strictObject({
    delivery: text,
    pickup: text,
    deliveryNote: text,
    pickupNote: text,
  }),
  menu: z.strictObject({
    searchPlaceholder: text,
    allCategories: text,
    allTags: text,
    addToCart: text,
    addedLabel: text,
    quickView: text,
    viewFullMenu: text,
    emptyTitle: text,
    emptySubtitle: text,
    resetFilters: text,
    allergensLabel: text,
    chooseOption: text,
    specialNoteLabel: text,
    specialNotePlaceholder: text,
    currencySymbol: text,
    unavailableLabel: text,
  }),
  cart: z.strictObject({
    buttonLabel: text,
    title: text,
    emptyTitle: text,
    emptySubtitle: text,
    browseMenuCta: text,
    subtotalLabel: text,
    packagingLabel: text,
    packagingFeeText: text,
    customerNameLabel: text,
    customerNamePlaceholder: text,
    customerPhoneLabel: text,
    customerPhonePlaceholder: text,
    addressLabel: text,
    addressPlaceholder: text,
    pickupTimeLabel: text,
    pickupTimePlaceholder: text,
    orderWhatsappCta: text,
    copySummaryCta: text,
    copiedLabel: text,
    clearCart: text,
    whatsappGreeting: text,
    orderReadyNote: text,
    validationError: text,
  }),
  offers: z.strictObject({
    copyCode: text,
    copiedCode: text,
    validUntilPrefix: text,
    minOrderPrefix: text,
    orderNowCta: text,
  }),
  reserve: z.strictObject({
    dateLabel: text,
    timeLabel: text,
    guestsLabel: text,
    seatingLabel: text,
    occasionLabel: text,
    nameLabel: text,
    phoneLabel: text,
    emailLabel: text,
    notesLabel: text,
    notesPlaceholder: text,
    submitCta: text,
    submittingCta: text,
    successTitle: text,
    successMessage: text,
    referenceLabel: text,
    bookAnotherCta: text,
    seatingOptions: z.array(text).min(1),
    occasionOptions: z.array(text).min(1),
    timeSlots: z.array(text).min(1),
    guestRange: z.strictObject({
      min: z.number().int().min(1),
      max: z.number().int().min(2),
    }),
  }),
  locations: z.strictObject({
    primaryBadge: text,
    seatingPrefix: text,
    hoursTitle: text,
    callBranch: text,
  }),
  qrMenu: z.strictObject({
    tableLabel: text,
    tablePlaceholder: text,
    printCta: text,
    scanPrompt: text,
    menuLinkLabel: text,
    compactMenuTitle: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const blocksSchema = z.strictObject({
  trustBadges: sectionCopySchema,
  featuredMenu: sectionCopySchema,
  offersBand: sectionCopySchema,
  storyPreview: z.strictObject({
    eyebrow: text.optional(),
    title: text,
    paragraphs: z.array(text).min(1),
    cta: linkSchema,
    image: imageSchema.optional(),
  }),
  stats: sectionCopySchema,
  testimonials: sectionCopySchema,
  galleryPreview: sectionCopySchema,
  locationsPreview: sectionCopySchema,
  faq: sectionCopySchema,
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    sections: sectionsSchema(["hero"]),
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      stickerLabel: text.optional(),
      image: imageSchema.optional(),
    }),
  }),
  menu: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["menuBrowser"]),
  }),
  offers: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["offersGrid"]),
  }),
  reserve: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["reserveForm"]),
    perksTitle: text,
    perks: z.array(text).min(1),
  }),
  story: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["storyContent", "values", "team"]),
    story: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    values: sectionCopySchema.extend({
      items: z
        .array(z.strictObject({ icon: iconName, title: text, description: text }))
        .max(6),
    }),
    team: sectionCopySchema,
  }),
  gallery: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["galleryGrid"]),
  }),
  locations: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["locationsGrid", "map"]),
    map: sectionCopySchema,
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["contactMain", "map"]),
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
    inquiryTopics: z.array(text).min(1),
  }),
  qrMenu: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["qrMenuSheet"]),
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsSchema(["faqList"]),
  }),
});

export const siteSchema = z.strictObject({
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    priceRange: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  deliveryPartners: z.strictObject({
    swiggy: z.strictObject({ label: text, url: z.url({ protocol: /^https$/ }) }).optional(),
    zomato: z.strictObject({ label: text, url: z.url({ protocol: /^https$/ }) }).optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
    openStatusBanner: z.boolean(),
    cartDrawer: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type HoursEntry = z.infer<typeof hoursSchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];
export type DietaryType = (typeof DIETARY_TYPES)[number];
export type MenuTag = (typeof MENU_TAGS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const sample = z.boolean();

export const menuCategorySchema = z.strictObject({
  slug,
  name: text,
  icon: iconName,
  description: text.optional(),
});

export const menuVariantSchema = z.strictObject({
  label: text,
  price: z.number().positive(),
});

export const menuItemSchema = z.strictObject({
  slug,
  name: text,
  category: slug,
  price: z.number().positive(),
  unit: text.optional(),
  dietary: z.enum(DIETARY_TYPES),
  tags: z.array(z.enum(MENU_TAGS)).default([]),
  description: text.max(300),
  allergens: z.array(text).default([]),
  variants: z.array(menuVariantSchema).optional(),
  image: imageSchema,
  featured: z.boolean().default(false),
  available: z.boolean().default(true),
});

export const menuSchema = z.strictObject({
  categories: z.array(menuCategorySchema).min(1),
  items: z.array(menuItemSchema).min(1),
});

export const offerSchema = z.strictObject({
  id: slug,
  title: text,
  subtitle: text,
  code: text,
  discountLabel: text,
  validUntil: text,
  minOrder: text.optional(),
  badge: text.optional(),
  image: imageSchema.optional(),
});

export const locationSchema = z.strictObject({
  slug,
  name: text,
  address: text,
  locality: text,
  city: text,
  pincode: text,
  phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
  hours: z.array(hoursSchema).min(1),
  hoursNote: text.optional(),
  geo: z.strictObject({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  seatingCapacity: text.optional(),
  features: z.array(text).default([]),
  isPrimary: z.boolean().default(false),
});

export const trustBadgeSchema = z.strictObject({
  icon: iconName,
  title: text,
  text: text,
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
});

export const galleryItemSchema = imageSchema.extend({
  caption: text.optional(),
});

export const statSchema = z.strictObject({
  value: text,
  label: text,
  sample,
});

export const offersSchema = z.array(offerSchema);
export const locationsSchema = z.array(locationSchema).min(1);
export const trustBadgesSchema = z.array(trustBadgeSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const gallerySchema = z.array(galleryItemSchema);
export const statsSchema = z.array(statSchema);

export type MenuCategory = z.infer<typeof menuCategorySchema>;
export type MenuItem = z.infer<typeof menuItemSchema>;
export type MenuData = z.infer<typeof menuSchema>;
export type Offer = z.infer<typeof offerSchema>;
export type Location = z.infer<typeof locationSchema>;
export type TrustBadge = z.infer<typeof trustBadgeSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Stat = z.infer<typeof statSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^[+\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail"))]),
  service: z.string().trim().max(120),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: z.literal(true, err("consent")),
  company: z.string().max(0).optional(),
});

export const reserveFormSchema = z.object({
  date: z.string().trim().min(1, err("required")),
  timeSlot: z.string().trim().min(1, err("required")),
  guests: z.number().int().min(1).max(30),
  seating: z.string().trim().min(1, err("required")),
  occasion: z.string().trim(),
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^[+\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail"))]),
  notes: z.string().trim().max(500),
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;
export type ReserveFormInput = z.infer<typeof reserveFormSchema>;
export type FormKind = "contact" | "reserve";
export type SubmitFormResult =
  | { ok: true; reference?: string }
  | { ok: false; error: "invalid" | "network" };
