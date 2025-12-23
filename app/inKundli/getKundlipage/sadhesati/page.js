// app/inKundli/getKundlipage/sadhesati/page.js

import SadeSatiClientWrapper from "./SadeSatiClientWrapper";

export default function Page({ searchParams }) {
  return <SadeSatiClientWrapper hash={searchParams.hash} />;
}
