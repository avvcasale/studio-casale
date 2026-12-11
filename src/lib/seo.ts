export const SITE_URL = "https://avvocatoattardi.com";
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
export const getCanonical = (path: string = "") => `${SITE_URL}${path}`;

export type PageMetadata = {
  title: string;
  description: string;
  path: string;
  type: "website" | "article";
  publishedTime?: string;
  noIndex: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  noIndex = false,
}: Partial<PageMetadata> & Pick<PageMetadata, "title" | "description" | "path">): PageMetadata {
  return {
    title,
    description,
    path,
    type,
    publishedTime,
    noIndex,
  };
}
