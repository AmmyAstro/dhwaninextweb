// app/inKundli/getKundlipage/generalPred/page.js

import GeneralClientWrapper from "./GeneralClientWrapper";

export default function Page({ searchParams }) {
  return <GeneralClientWrapper hash={searchParams.hash} />;
}
