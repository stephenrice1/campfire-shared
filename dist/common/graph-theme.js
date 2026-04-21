"use strict";
/**
 * Resolved graph theme contract for the Results screen (question cards, bar list).
 * API returns this shape; campfire and campfire-admin both consume it.
 * Only the 11 design tokens (heading, logo text, bar label, bar track/fill).
 * All values are strings (DB stores content_light_mode / content_dark_mode as text).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.zGraphThemeEnvelope = exports.zGraphTheme = exports.zGraphThemePalette = void 0;
const zod_1 = require("zod");
/** Optional string (or null) for design token fields. */
const optionalString = zod_1.z.string().nullish();
/**
 * Zod schema for GraphThemePalette. Use with .safeParse(response) or .parse(response) to validate API output.
 */
exports.zGraphThemePalette = zod_1.z.object({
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
exports.zGraphTheme = zod_1.z.object({
    light: exports.zGraphThemePalette,
    dark: exports.zGraphThemePalette,
});
/**
 * Zod schema for the wrapped GET graph brand config response (success or error).
 * Use zGraphThemeEnvelope.safeParse(await response.json()) to validate; then check parsed.data.success and use parsed.data.data when true.
 */
exports.zGraphThemeEnvelope = zod_1.z.discriminatedUnion('success', [
    zod_1.z.object({
        success: zod_1.z.literal(true),
        message: zod_1.z.string(),
        data: exports.zGraphTheme,
    }),
    zod_1.z.object({
        success: zod_1.z.literal(false),
        message: zod_1.z.string(),
        data: zod_1.z.null(),
    }),
]);
//# sourceMappingURL=graph-theme.js.map