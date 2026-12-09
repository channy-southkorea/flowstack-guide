import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="container">
        <div className="breadcrumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>404</span>
        </div>
        <h1 className="page-title">This page does not exist</h1>
        <p className="page-lede">
          The guide you were looking for may have moved. Everything we publish is listed on the guides
          index.
        </p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/guides">
            All guides <span className="btn-arrow">→</span>
          </Link>
          <Link className="btn btn-ghost" href="/">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
