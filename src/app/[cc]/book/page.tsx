import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingPage } from "@/components/booking/BookingPage";
import { getCountry } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description: "Book a free in-home consultation and measure in under a minute.",
};

export default async function Book({ params }: PageProps<"/[cc]/book">) {
  const { cc } = await params;
  const country = getCountry(cc);
  if (!country) notFound();
  return <BookingPage country={country} />;
}
