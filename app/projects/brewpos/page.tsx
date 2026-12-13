import { redirect } from "next/navigation";
import { brewposDemoPath } from "@/data/projects";

export default function BrewPOSPage() {
  redirect(brewposDemoPath);
}
