import { initCountUps, initTheme, initVideoPreviews } from "../vendor/oli-designsystem/index.js";

// These scoped APIs own animation, reduced motion and accessible fallbacks.
// Website navigation, search and other existing controllers keep their scope.
if (document.body.matches(".platform-intelligence, .contact-page")) initTheme(document);
initCountUps(document);
initVideoPreviews(document);
