// app/inKundli/getKundlipage/page.tsx
import { Suspense } from "react";
import KundliRenderer from "./KundliRenderer";

export default function Kundlipage() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading kundli...</div>}>
      <KundliRenderer />
    </Suspense>
  );
}
