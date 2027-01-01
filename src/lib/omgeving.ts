/**
 * Is dit een voorbeeldversie op Vercel?
 * Ja als Vercel hem als preview bouwt, en altijd voor de branch 'redesign'
 * (de klantpreview), ook als Vercel die als 'production' van het
 * previewproject bouwt. Na samenvoegen bouwt Vercel vanaf 'main'.
 */
const vercelOmgeving = process.env.VERCEL_ENV;

export const isVoorbeeldversie =
  (Boolean(vercelOmgeving) && vercelOmgeving !== 'production') ||
  process.env.VERCEL_GIT_COMMIT_REF === 'redesign';
