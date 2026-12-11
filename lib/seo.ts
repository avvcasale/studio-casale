import type { Metadata } from "next";

const configuredSiteUrl = process.env.SITE_URL?.trim();
export const SITE_URL = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : "https://example.com";
export const DEFAULT_TITLE = "Studio Legale a Salerno";
export const SITE_NAME = "Studio Legale Casale";
export const SITE_SHORT_TITLE = "Studio Legale Casale";
export const DEFAULT_DESCRIPTION =
  "Lo Studio Legale Casale offre consulenza e assistenza legale a Salerno in diritto penale, civile, del lavoro, tributario e previdenziale.";
export const DEFAULT_OG_IMAGE = {
  url: "/logo.jpeg",
  width: 1422,
  height: 847,
  alt: "Logo dello Studio Legale Casale",
};
const googleSiteVerification = "EqV6SgGJE-iu42F2C6ZN7BuYnb7QICpMVLaKbrDPt3k";

export const getCanonical = (path: string = "") => `${SITE_URL}${path}`;

const absoluteUrl = (pathOrUrl?: string) => {
  if (!pathOrUrl) return SITE_URL;
  try {
    return new URL(pathOrUrl, SITE_URL).toString();
  } catch {
    return SITE_URL;
  }
};

interface OgImageDescriptor {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

// Normalize image with defaults
const normalizeImage = (image?: OgImageDescriptor) => {
  const img = image ?? DEFAULT_OG_IMAGE;
  return {
    url: absoluteUrl(img.url),
    width: img.width ?? DEFAULT_OG_IMAGE.width,
    height: img.height ?? DEFAULT_OG_IMAGE.height,
    alt: img.alt ?? DEFAULT_OG_IMAGE.alt,
  };
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${DEFAULT_TITLE} | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: "Studio legale Casale", url: SITE_URL }],
  publisher: "Studio legale Casale",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [normalizeImage()],
  },
  appleWebApp: {
    title: "Studio Legale Casale",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [normalizeImage().url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  category: "legal",
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonical = getCanonical(path);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      locale: "it_IT",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      images: [normalizeImage()],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [normalizeImage().url],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
