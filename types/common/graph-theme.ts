/**
 * Resolved graph theme contract for the Results screen (question cards, bar list).
 * API returns this shape; campfire and campfire-admin both consume it.
 * Only the 11 design tokens (heading, logo text, bar label, bar track/fill).
 * All values are strings (DB stores content_light_mode / content_dark_mode as text).
 */

import { z } from 'zod';

export interface GraphThemePalette {
    /** CardTitle (question text) – font family name, e.g. Lato */
    headingFontFamily?: string | null;
    /** CardTitle – font size as string, e.g. "18" */
    headingFontSize?: string | null;
    /** CardTitle – colour string (hex etc.), e.g. "#1a1a1a" */
    headingColor?: string | null;
    /** Logo text at top of card – font family */
    logoTextFontFamily?: string | null;
    /** Logo text – font size as string */
    logoTextFontSize?: string | null;
    /** Logo text – colour string */
    logoTextColor?: string | null;
    /** Bar row label and percentage – font family */
    barLabelFontFamily?: string | null;
    /** Bar label and percentage – font size as string */
    barLabelFontSize?: string | null;
    /** Bar label and percentage – colour string */
    barLabelColor?: string | null;
    /** Bar track (background) – colour string */
    barTrackColor?: string | null;
    /** Bar fill – colour string */
    barFillColor?: string | null;
  }

  /**
   * Get graph brand config API response must use this shape; admin and mobile share this contract.
   */
  export interface GraphTheme {
    light: GraphThemePalette;
    dark: GraphThemePalette;
  }

  /**
   * Response body type for GET graph brand config; use this type when you only need the theme payload.
   */
  export type GraphThemeApiResponse = GraphTheme;

  /**
   * Success variant of the wrapped response for GET /api/brand-config/graph (campfire-admin).
   */
  export interface GraphThemeApiEnvelopeSuccess {
    success: true;
    message: string;
    data: GraphTheme;
  }

  /**
   * Error variant of the wrapped response (e.g. 404/500 or business error).
   */
  export interface GraphThemeApiEnvelopeError {
    success: false;
    message: string;
    data: null;
  }

  /**
   * Wrapped response body for GET /api/brand-config/graph (campfire-admin).
   * Use this when typing the full JSON response (success, message, data).
   * Check .success to narrow to success (data: GraphTheme) or error (data: null).
   */
  export type GraphThemeApiEnvelope =
    | GraphThemeApiEnvelopeSuccess
    | GraphThemeApiEnvelopeError;

  /** Optional string (or null) for design token fields. */
  const optionalString = z.string().nullish();

  /**
   * Zod schema for GraphThemePalette. Use with .safeParse(response) or .parse(response) to validate API output.
   */
  export const zGraphThemePalette = z.object({
    headingFontFamily: optionalString,
    headingFontSize: optionalString,
    headingColor: optionalString,
    logoTextFontFamily: optionalString,
    logoTextFontSize: optionalString,
    logoTextColor: optionalString,
    barLabelFontFamily: optionalString,
    barLabelFontSize: optionalString,
    barLabelColor: optionalString,
    barTrackColor: optionalString,
    barFillColor: optionalString,
  });

  /**
   * Zod schema for GraphTheme (get graph brand config response). Use zGraphTheme.safeParse(apiResponse) to validate.
   */
  export const zGraphTheme = z.object({
    light: zGraphThemePalette,
    dark: zGraphThemePalette,
  });

  /**
   * Zod schema for the wrapped GET graph brand config response (success or error).
   * Use zGraphThemeEnvelope.safeParse(await response.json()) to validate; then check parsed.data.success and use parsed.data.data when true.
   */
  export const zGraphThemeEnvelope = z.discriminatedUnion('success', [
    z.object({
      success: z.literal(true),
      message: z.string(),
      data: zGraphTheme,
    }),
    z.object({
      success: z.literal(false),
      message: z.string(),
      data: z.null(),
    }),
  ]);