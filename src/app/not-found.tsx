import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>This path doesn&apos;t lead anywhere.</h1>
      <p>The page may have moved, or the link may be out of date.</p>
      <Link className="button button--primary" href="/">
        <ArrowLeft size={17} aria-hidden="true" />
        Return home
      </Link>
    </main>
  );
}
