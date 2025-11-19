import Link from "next/link";

export const metadata = {
  title: "Services",
};

function Services() {
  return (
    <>
      <h1>All Services</h1>
      <ul>
        <li>
          <Link href="/services/web-dev">Web Development</Link>
        </li>
        <li>
          <Link href="/services/seo">SEO</Link>
        </li>
      </ul>
      <Link href="/">Go to Home</Link>
    </>
  );
}

export default Services;
