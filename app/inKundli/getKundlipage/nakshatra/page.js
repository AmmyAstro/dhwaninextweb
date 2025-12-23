// app/inKundli/getKundlipage/nakshatra/page.js

import NakshatraClientWrapper from "./NakshatraClientWrapper";

export default function Page({ searchParams }) {
  return <NakshatraClientWrapper hash={searchParams.hash} />;
}
