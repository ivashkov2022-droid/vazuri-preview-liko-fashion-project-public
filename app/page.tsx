import type { Metadata } from "next";
import { FashionProject } from "./FashionProject";

export const metadata: Metadata = {
  title: "NŌRRA — Red Study",
  description:
    "Редакционная fashion-история NŌRRA: смелый цвет, чистая форма и новая коллекция Red Study.",
};

export default function Home() {
  return <FashionProject />;
}
