export type ImageRef = { src: string; alt: string };

/** Photo card of the "Nuestros servicios" grid: the title is the only copy. */
export type PortfolioServiceCard = {
  title: string;
  href: string;
  image: ImageRef;
};

/** Numbered card of the "Nuestros servicios" strip (01–05). */
export type PortfolioNumberedService = {
  number: string;
  title: string;
  summary: string;
  href: string;
  image: ImageRef;
};

export type PortfolioStory = {
  tag: string;
  title: string;
  description: string;
  href: string;
  image: ImageRef;
};

export type PortfolioQuickLink = {
  label: string;
  href: string;
};

export type PortfolioHeroContent = {
  heading: string;
  description: string;
  cta: PortfolioQuickLink;
  videoSrc: string;
  poster: ImageRef;
};

/** Item of the "Por qué elegirnos" tab. */
export type PortfolioWhyItem = {
  title: string;
  description: string;
  href: string;
};

/** Figure of the "Crecimiento" tab: a caption above the value. */
export type PortfolioGrowthStat = {
  caption: string;
  value: string;
  label?: string;
};

/** Figure of the "Capacidad instalada" tab. */
export type PortfolioCapacityStat = {
  value: string;
  label: string;
};

/** Icon tiles of the "¿Quiénes somos?" section: a label and its link. */
export type PortfolioTile = {
  label: string;
  href: string;
  icon: "shield" | "trending" | "bed";
};

/** Captioned photo without a link, used by "Infraestructura institucional". */
export type PortfolioCaptionedImage = {
  caption: string;
  image: ImageRef;
};

export type PortfolioNavLink = {
  label: string;
  href: string;
};

/** Area of the "Nuestros servicios" menu with the services listed under it. */
export type PortfolioServiceArea = {
  id: string;
  label: string;
  links: PortfolioNavLink[];
};

/* ------------------------------------------------------------------ *
 * Inner pages of the portfolio.
 *
 * Every inner page of the deployed portfolio is a different stack of
 * sections, so a page is described as a list of blocks instead of a fixed
 * template. That keeps the content a 1:1 copy of the live page.
 * ------------------------------------------------------------------ */

export type PortfolioCardItem = {
  title: string;
  body?: string;
  href?: string;
};

export type PortfolioStepItem = {
  title: string;
  body?: string;
};

export type PortfolioStatItem = {
  value: string;
  title?: string;
  body?: string;
};

/** Specialty group: a title plus the subspecialties listed under it. */
export type PortfolioGroupItem = {
  title: string;
  href?: string;
  body?: string;
  items?: string[];
};

/** Hospitalization option of the "Suite VIP" page. */
export type PortfolioRoomOption = {
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  image: ImageRef;
  badge?: string;
  cta?: PortfolioQuickLink;
};

export type PortfolioComparisonRow = {
  feature: string;
  values: (boolean | string)[];
};

/** Expandable item: the live pages collapse these long descriptions. */
export type PortfolioAccordionItem = {
  title: string;
  subtitle?: string;
  body: string[];
  items?: string[];
};

export type PortfolioPlan = {
  name: string;
  description: string;
  price: string;
  includes: string[];
};

export type PortfolioBlock =
  /**
   * Photo that opens the page. The hero is chosen by its size and shape: full-width photo,
   * split, or typographic when the image is a tinted panoramic banner or too small.
   */
  | {
      kind: "banner";
      image: ImageRef;
      facts?: { value: string; label: string }[];
      /** Focal point of the photo in the full-width hero (CSS `object-position`). */
      focus?: string;
    }
  | { kind: "intro"; title: string; subtitle?: string; body?: string[] }
  /** Photo beside a block of copy. */
  | {
      kind: "feature";
      title?: string;
      eyebrow?: string;
      body?: string[];
      image?: ImageRef;
      cta?: PortfolioQuickLink;
      reverse?: boolean;
      /** Shows the photo in its own proportion instead of cropping it to 4:3 (wide photos stay sharp). */
      naturalRatio?: boolean;
    }
  | { kind: "cards"; title?: string; body?: string; items: PortfolioCardItem[]; cols?: 2 | 3 | 4 }
  | { kind: "bullets"; title?: string; items: string[] }
  /** Ordered steps, such as the path of a patient through a service. */
  | { kind: "steps"; title?: string; body?: string; items: PortfolioStepItem[] }
  | { kind: "stats"; title?: string; items: PortfolioStatItem[] }
  | { kind: "groups"; title?: string; body?: string; items: PortfolioGroupItem[] }
  | { kind: "gallery"; title?: string; body?: string; images: ImageRef[] }
  /** Grid of photo cards whose only copy is the title. */
  | {
      kind: "photoCards";
      title?: string;
      body?: string;
      items: { title: string; body?: string; href?: string; image: ImageRef }[];
      cols?: 2 | 3 | 4;
    }
  | { kind: "rooms"; title?: string; items: PortfolioRoomOption[] }
  | { kind: "accordion"; title?: string; body?: string; items: PortfolioAccordionItem[] }
  | { kind: "plans"; title?: string; items: PortfolioPlan[] }
  | {
      kind: "comparison";
      title?: string;
      /** Header of the first column; "Característica" when omitted. */
      rowHeader?: string;
      columns: string[];
      rows: PortfolioComparisonRow[];
      /** Short note shown under the table. */
      note?: string;
    }
  /** Navy band that closes the page. */
  | { kind: "closing"; title: string; body?: string; cta?: PortfolioQuickLink };

export type PortfolioPageContent = {
  /** Page title used for the document metadata. */
  title: string;
  /** "Volver a servicios" link; the live pages point it at different places. */
  back: PortfolioQuickLink;
  /** Links of the local menu shown above the content. */
  nav?: PortfolioQuickLink[];
  blocks: PortfolioBlock[];
};
