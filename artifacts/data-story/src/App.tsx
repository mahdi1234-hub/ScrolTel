import { useEffect } from "react";
import SolarStory from "@/pages/SolarStory";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return <SolarStory />;
}
