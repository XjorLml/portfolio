/**
 * The site opens in the light theme on every visit, whatever the system
 * setting. A switch to dark is the reader's own choice and lasts for that
 * visit only: it is kept in sessionStorage, so it survives a reload and ends
 * when the tab closes.
 */
export const THEME_KEY = "theme";

/** Announced on window when the theme changes, so the effects can follow. */
export const THEME_EVENT = "site:theme";

/**
 * The colour a browser gives its own bars around the page (the address bar on
 * a phone): the page background, --paper in globals.css, in each theme. A unit
 * test keeps the two in step.
 */
export const THEME_COLOR = { light: "#ffffff", dark: "#14122b" } as const;

/** Runs in <head> before first paint, so a reload in the dark theme never flashes light. */
export const themeScript = `(function(){try{if(sessionStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;
