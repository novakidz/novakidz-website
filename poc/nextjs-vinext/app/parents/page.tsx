import { redirect } from "next/navigation";

// Keep the legacy, unprefixed URL aligned with the canonical localised route.
export default function ParentsPage() {
  redirect("/en/parents");
}
