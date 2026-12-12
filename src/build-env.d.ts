/** The year the site was built in, from vite.config.ts `define`. */
declare const __BUILD_YEAR__: number;

/**
 * Counts from the 駭了沒 (it-threats.sryze.cc) data file at build time, from
 * vite.config.ts `define`; null when the site could not be read.
 */
declare const __IT_THREATS_STATS__: {
  incidents: number;
  companies: number;
  /** YYYY-MM-DD, or null when the data file gave none */
  updated: string | null;
} | null;
