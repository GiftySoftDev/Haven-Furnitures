import { Empty } from "../src/components/ui";
export default function NotFound() {
  return (
    <Empty
      title="We couldn’t find that page"
      text="The piece may have been removed, or the link is wrong."
      cta="Back to home"
      href="/home"
    />
  );
}
