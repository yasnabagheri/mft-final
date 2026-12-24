import "./modules/formValidation.js";
import { updatePlaceholders } from "./modules/responsivePlaceholder.js";

updatePlaceholders();
window.addEventListener("resize", updatePlaceholders);
