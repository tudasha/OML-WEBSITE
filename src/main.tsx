import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// Fonturi găzduite local (nu de pe fonts.googleapis.com, care trimitea IP-ul fiecărui
// vizitator către Google fără acord). Doar greutățile folosite efectiv în site.
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./index.css";
import { initConsent } from "./lib/consent";

// Pornit înainte de React: banner-ul de consimțământ + Consent Mode, înainte de orice script
// neesențial. Pentru vizitatorii care au acceptat deja, GA pornește cât mai devreme.
initConsent();

createRoot(document.getElementById("root")!).render(<App />);
