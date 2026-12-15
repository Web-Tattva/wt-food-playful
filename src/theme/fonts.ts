/**
 * Active font pairing.
 * Switch between "./font-pairings/playful" (Fredoka + Nunito) and
 * "./font-pairings/editorial" (Fraunces + Plus Jakarta Sans).
 *
 * next/font preloads every font imported by a module, so only import the active pairing.
 */
export { fontBody, fontHeading, fontVariables } from "./font-pairings/playful";
