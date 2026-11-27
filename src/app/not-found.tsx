import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="container-site flex min-h-dvh flex-col items-start justify-center gap-6">
      <Wordmark />
      <h1 className="text-h1">That page has gone dark.</h1>
      <p className="text-lg text-stone">Let’s get you somewhere brighter.</p>
      <div className="flex gap-3">
        <Link href="/" className={buttonClass("primary", "lg")}>Go home</Link>
        <Link href="/locations" className={buttonClass("secondary", "lg")}>Choose location</Link>
      </div>
    </main>
  );
}
