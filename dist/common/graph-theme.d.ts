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
export type GraphThemeApiEnvelope = GraphThemeApiEnvelopeSuccess | GraphThemeApiEnvelopeError;
/**
 * Zod schema for GraphThemePalette. Use with .safeParse(response) or .parse(response) to validate API output.
 */
export declare const zGraphThemePalette: z.ZodObject<{
    headingFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    headingFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    headingColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoTextFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoTextFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoTextColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barLabelFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barLabelFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barLabelColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barTrackColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    barFillColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    headingFontFamily?: string | null | undefined;
    headingFontSize?: string | null | undefined;
    headingColor?: string | null | undefined;
    logoTextFontFamily?: string | null | undefined;
    logoTextFontSize?: string | null | undefined;
    logoTextColor?: string | null | undefined;
    barLabelFontFamily?: string | null | undefined;
    barLabelFontSize?: string | null | undefined;
    barLabelColor?: string | null | undefined;
    barTrackColor?: string | null | undefined;
    barFillColor?: string | null | undefined;
}, {
    headingFontFamily?: string | null | undefined;
    headingFontSize?: string | null | undefined;
    headingColor?: string | null | undefined;
    logoTextFontFamily?: string | null | undefined;
    logoTextFontSize?: string | null | undefined;
    logoTextColor?: string | null | undefined;
    barLabelFontFamily?: string | null | undefined;
    barLabelFontSize?: string | null | undefined;
    barLabelColor?: string | null | undefined;
    barTrackColor?: string | null | undefined;
    barFillColor?: string | null | undefined;
}>;
/**
 * Zod schema for GraphTheme (get graph brand config response). Use zGraphTheme.safeParse(apiResponse) to validate.
 */
export declare const zGraphTheme: z.ZodObject<{
    light: z.ZodObject<{
        headingFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        headingFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        headingColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barTrackColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barFillColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    }, {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    }>;
    dark: z.ZodObject<{
        headingFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        headingFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        headingColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoTextColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barLabelColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barTrackColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        barFillColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    }, {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    light: {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    };
    dark: {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    };
}, {
    light: {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    };
    dark: {
        headingFontFamily?: string | null | undefined;
        headingFontSize?: string | null | undefined;
        headingColor?: string | null | undefined;
        logoTextFontFamily?: string | null | undefined;
        logoTextFontSize?: string | null | undefined;
        logoTextColor?: string | null | undefined;
        barLabelFontFamily?: string | null | undefined;
        barLabelFontSize?: string | null | undefined;
        barLabelColor?: string | null | undefined;
        barTrackColor?: string | null | undefined;
        barFillColor?: string | null | undefined;
    };
}>;
/**
 * Zod schema for the wrapped GET graph brand config response (success or error).
 * Use zGraphThemeEnvelope.safeParse(await response.json()) to validate; then check parsed.data.success and use parsed.data.data when true.
 */
export declare const zGraphThemeEnvelope: z.ZodDiscriminatedUnion<"success", [z.ZodObject<{
    success: z.ZodLiteral<true>;
    message: z.ZodString;
    data: z.ZodObject<{
        light: z.ZodObject<{
            headingFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            headingFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            headingColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barTrackColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barFillColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        }, {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        }>;
        dark: z.ZodObject<{
            headingFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            headingFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            headingColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoTextColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelFontFamily: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelFontSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barLabelColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barTrackColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            barFillColor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        }, {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        light: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
        dark: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
    }, {
        light: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
        dark: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
    }>;
}, "strip", z.ZodTypeAny, {
    message: string;
    success: true;
    data: {
        light: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
        dark: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
    };
}, {
    message: string;
    success: true;
    data: {
        light: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
        dark: {
            headingFontFamily?: string | null | undefined;
            headingFontSize?: string | null | undefined;
            headingColor?: string | null | undefined;
            logoTextFontFamily?: string | null | undefined;
            logoTextFontSize?: string | null | undefined;
            logoTextColor?: string | null | undefined;
            barLabelFontFamily?: string | null | undefined;
            barLabelFontSize?: string | null | undefined;
            barLabelColor?: string | null | undefined;
            barTrackColor?: string | null | undefined;
            barFillColor?: string | null | undefined;
        };
    };
}>, z.ZodObject<{
    success: z.ZodLiteral<false>;
    message: z.ZodString;
    data: z.ZodNull;
}, "strip", z.ZodTypeAny, {
    message: string;
    success: false;
    data: null;
}, {
    message: string;
    success: false;
    data: null;
}>]>;
//# sourceMappingURL=graph-theme.d.ts.map