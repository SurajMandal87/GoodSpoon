import type { Metadata } from "next";
import MenuPageContent from "./MenuPageContent";

export const metadata: Metadata = {
  title: "Menu | Good Spoon - Multicuisine Fine Dining Restaurant Ranchi",
  description:
    "Explore Good Spoon's multicuisine menu featuring North Indian, Chinese, Mughlai, Pizza, Sichuan, desserts, and beverages. Premium dishes at affordable prices.",
};

export default function MenuPage() {
  return <MenuPageContent />;
}
