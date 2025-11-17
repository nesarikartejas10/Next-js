import Link from "next/link";

function Home() {
  return (
    <>
      <h1>Welcome Home 🏠</h1>
      <Link href="/about">Go to About</Link>{" "}
      <Link href="/services">Go to Services</Link>
    </>
  );
}

export default Home;
