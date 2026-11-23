#!/usr/bin/env node
/**
 * Push the PRP content (src/data/prpContent.js) to Sanity.
 *
 *   Dry run (default — changes nothing, writes the planned changes to
 *   scripts/out/prp-mutations.json and prints a summary):
 *     node scripts/push-prp.mjs
 *
 *   Apply (writes the PUBLISHED documents in production):
 *     macOS/Linux:  SANITY_TOKEN=sk... node scripts/push-prp.mjs --apply
 *     PowerShell:   $env:SANITY_TOKEN="sk..."; node scripts/push-prp.mjs --apply
 *   Token: https://www.sanity.io/manage/project/puzajrus/api#tokens (Editor role)
 *
 * Updates main-treatment-prp and its 5 rows (existing PRP sub-treatments). Nothing is created.
 * What exactly is written is described in scripts/lib/push-long-form.mjs.
 */
import { pushLongForm } from './lib/push-long-form.mjs';

await pushLongForm({ contentFile: 'src/data/prpContent.js', prefix: 'PRP', outName: 'prp' });
