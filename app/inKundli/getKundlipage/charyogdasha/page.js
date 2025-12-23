// app/inKundli/getKundlipage/charyogdasha/page.js

import CharYogClientWrapper from "./CharYogClientWrapper";

export default function Page({ searchParams }) {
  return <CharYogClientWrapper hash={searchParams.hash} />;
}
