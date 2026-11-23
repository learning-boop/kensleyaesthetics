#!/usr/bin/env node
/**
 * Push the Microneedling content (src/data/microneedlingContent.js) to Sanity.
 *
 *   Dry run (default — changes nothing, writes the planned changes to
 *   scripts/out/microneedling-mutations.json and prints a summary):
 *     node scripts/push-microneedling.mjs
 *
 *   Apply (writes the PUBLISHED documents in production):
 *     macOS/Linux:  SANITY_TOKEN=sk... node scripts/push-microneedling.mjs --apply
 *     PowerShell:   $env:SANITY_TOKEN="sk..."; node scripts/push-microneedling.mjs --apply
 *   Token: https://www.sanity.io/manage/project/puzajrus/api#tokens (Editor role)
 *
 * Updates mainTreatment-microneedling and creates (if missing) its 3 concern rows.
 * What exactly is written is described in scripts/lib/push-long-form.mjs.
 */
import { pushLongForm } from './lib/push-long-form.mjs';

await pushLongForm({ contentFile: 'src/data/microneedlingContent.js', prefix: 'MICRONEEDLING', outName: 'microneedling' });
