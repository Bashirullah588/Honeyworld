// Modified for the independent student store template.
// app/policies/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Return & Exchange Policy | NATURAL HONEY AND DRY FRUITS",
  description:
    "NATURAL HONEY AND DRY FRUITS has no return or exchange policy listed at this time.",
};

export default function PoliciesPage() {
  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
        Return &amp; Exchange Policy
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        N/A. For questions about an order, contact us by WhatsApp or email.
      </p>
    </section>
  );
}

