import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./index.css";
import heroUrl from "./assets/images/home-hero.webp";

const link = document.createElement("link");
link.rel = "preload";
link.as = "image";
link.href = heroUrl;
link.fetchPriority = "high";
document.head.appendChild(link);

createRoot(document.getElementById("root")!).render(<App />);
