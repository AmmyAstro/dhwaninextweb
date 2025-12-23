// app/inKundli/getKundlipage/doshas/page.js

import DoshaClientWrapper from "./DoshaClientWrapper";

export default function Page({ searchParams }) {
  return <DoshaClientWrapper hash={searchParams.hash} />;
}
