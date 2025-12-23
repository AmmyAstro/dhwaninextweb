
import SuggestClientWrapper from "./SuggestClientWrapper";

export default function Page({ searchParams }) {
  return <SuggestClientWrapper hash={searchParams.hash} />;
}
