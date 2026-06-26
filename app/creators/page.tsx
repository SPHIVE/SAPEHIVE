import { HashScroll } from "@/components/HashScroll";
import { CreatorPage } from "@/components/CreatorPage";

export const metadata = {
  title: "Join as a Creator | Sapehive"
};

export default function Creators() {
  return (
    <>
      <HashScroll />
      <CreatorPage />
    </>
  );
}
