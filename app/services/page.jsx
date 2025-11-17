import Link from "next/link";

function Services() {
  return (
    <>
      <h1>All Services</h1>
      <ul>
        <li>
          <Link href="/services/web-dev">Web Development</Link>
          <Link href="/services/seo">SEO</Link>
        </li>
        <li></li>
      </ul>
      <Link href="/">Go to Home</Link>
    </>
  );
}

export default Services;
