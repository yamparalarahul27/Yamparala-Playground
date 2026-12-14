/** The preserved homepage keeps its original Ask/WhatsApp dock. */
export const BOTTOM_DOCK_ROUTES: string[] = ["/previous-homepage"];

/**
 * The portfolio's minimal pages, which share its app bar and text flights.
 * None of them live on this site, so the list is empty here: every page of
 * the Playground uses the plain chrome. Kept so the components copied from
 * the portfolio work unchanged.
 */
export const MINIMAL_ROUTES: string[] = [];
export const isMinimalRoute = (pathname: string) => MINIMAL_ROUTES.includes(pathname);
