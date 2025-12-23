// app/inKundli/getKundlipage/lalkitab/page.js

import LalkitabClientWrapper from "./LalkitabClientWrapper";

export default function Page({ searchParams }) {
  return <LalkitabClientWrapper hash={searchParams.hash} />;
}
