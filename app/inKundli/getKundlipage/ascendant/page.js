// app/inKundli/getKundlipage/ascendant/page.js

import AscendantClientWrapper from "./AscendantClientWrapper";


export default function Page({ searchParams }) {
  return <AscendantClientWrapper hash={searchParams.hash} />;
}
