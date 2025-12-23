// app/inKundli/getKundlipage/myday/page.js

import MyDayClientWrapper from "./MyDayClientWrapper";

export default function Page({ searchParams }) {
  return <MyDayClientWrapper hash={searchParams.hash} />;
}
