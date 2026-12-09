import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {VISUAL_ASSETS} from "../visual-manifest.mjs";
import {visualAsset,visualMarkup,hasVisual} from "../visuals.mjs";
import {landmark} from "../town-art.mjs";
import {auditVisuals} from "../tools/audit-visuals.mjs";
test("159 GPT Images slots have unique stable IDs and correct file paths",()=>{
 assert.equal(VISUAL_ASSETS.length,159);assert.equal(new Set(VISUAL_ASSETS.map(a=>a.id)).size,159);
 for(const a of VISUAL_ASSETS){assert.equal(a.generator,"GPT Images");assert.equal(a.path,"assets/visuals/"+a.id+".webp");assert.ok(a.prompt);assert.equal(visualAsset(a.id),a);assert.equal(hasVisual(a.id),a.status==="approved");if(a.status!=="approved")assert.equal(visualMarkup(a.id),"");else assert.match(visualMarkup(a.id),/<img /);}
 assert.equal(visualMarkup("unknown"),"");
});
test("learning illustrations do not use SVG and pending locations are text-only",()=>{
 for(const file of ["app.mjs","town-art.mjs","path-ui.mjs","life-ui.mjs","school-ui.mjs","future-ui.mjs","future-meeting-ui.mjs","future-studio-ui.mjs","future-classroom-ui.mjs","job-deep-ui.mjs","career-tour-ui.mjs","town-stations-ui.mjs","town-passport-ui.mjs","town-journey-ui.mjs","career-cards-ui.mjs","town-projects-ui.mjs","town-classroom-ui.mjs","learning-pathways-ui.mjs","visuals.mjs"]){const source=fs.readFileSync(new URL("../"+file,import.meta.url),"utf8");assert.doesNotMatch(source,/<svg\b/i);}
 assert.equal(landmark("school"),visualMarkup("town-school",{className:"landmark"}));
});
test("registered visual files match manifest, dimensions, and checks",()=>assert.deepEqual(auditVisuals().issues,[]));
