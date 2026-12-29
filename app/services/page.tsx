import { redirect } from "next/navigation";

// Each service now has its own page (e.g. /mutual-funds); the home page lists them.
export default function ServicesPage() {
  redirect("/#services");
}
