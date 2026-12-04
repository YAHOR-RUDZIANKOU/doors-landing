const catalog = "/catalog";

export const ROUTES = {
  home: "/",
  catalog,
  catalogInterior: `${catalog}?type=interior`,
  catalogApartment: `${catalog}?type=entrance&subtype=apartment`,
  catalogHouse: `${catalog}?type=entrance&subtype=house`,
  contacts: "/contacts",
  privacyPolicy: "/privacy-policy",
} as const;

export const getDoorRoute = (slug: string) => `${ROUTES.catalog}/${slug}`;
