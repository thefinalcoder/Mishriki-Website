import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell error-page">
      <section className="panel">
        <div className="panel__title">
          <h1>404 - FILE NOT FOUND</h1>
          <span>ERROR.LOG</span>
        </div>
        <div className="panel__body">
          <p>
            The requested file is missing, moved, or hiding in another
            directory.
          </p>
          <p>
            <Link href="/">[RETURN TO HOME PAGE]</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
