import Link from "next/link";

function Home() {
  return (
    <>
      <h1>Technical Agency</h1>
      <ul>
        <li>
          <Link href="/services">Check Services</Link>
        </li>
        <li>
          <Link href="/blogs">Check Blogs</Link>
        </li>
      </ul>
    </>
  );
}

export default Home;
