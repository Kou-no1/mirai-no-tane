// The landmark API is retained for compatibility. All educational artwork is raster artwork from GPT Images; no SVG drawings.
import {visualMarkup} from "./visuals.mjs";
export function landmark(id){return visualMarkup("town-"+id,{className:"landmark"});}
