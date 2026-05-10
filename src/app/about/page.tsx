import type { Metadata } from "next";
import AboutPageContent from "./AboutPageContent";

export const metadata: Metadata = {
  title: "About Us | Good Spoon - Premium Fine Dining in Ranchi",
  description:
    "Learn about Good Spoon's journey as Ranchi's premier multicuisine fine dining restaurant. Discover our story, mission, and commitment to excellence.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
