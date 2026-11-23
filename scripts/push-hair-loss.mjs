#!/usr/bin/env node
/**
 * Push the Hair Loss Treatments content (src/data/hairLossContent.js) to Sanity.
 *
 *   Dry run (default — changes nothing, writes the planned changes to
 *   scripts/out/hair-loss-mutations.json and prints a summary):
 *     node scripts/push-hair-loss.mjs
 *
 *   Apply (writes the PUBLISHED documents in production):
 *     macOS/Linux:  SANITY_TOKEN=sk... node scripts/push-hair-loss.mjs --apply
 *     PowerShell:   $env:SANITY_TOKEN="sk..."; node scripts/push-hair-loss.mjs --apply
 *   Token: https://www.sanity.io/manage/project/puzajrus/api#tokens (Editor role)
 *
 * Creates (if missing) and updates mainTreatment-hair-loss-treatments and its 3 rows.
 * What exactly is written is described in scripts/lib/push-long-form.mjs.
 */
import { pushLongForm } from './lib/push-long-form.mjs';

await pushLongForm({ contentFile: 'src/data/hairLossContent.js', prefix: 'HAIR_LOSS', outName: 'hair-loss' });
