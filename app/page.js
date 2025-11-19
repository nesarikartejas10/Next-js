import Link from "next/link";

function Home() {
  return (
    <>
      <h1>Technical Agency</h1>
      <Link href="/blogs">Check Blogs</Link>
      <Link href="/services">Check Services</Link>
    </>
  );
}

export default Home;
