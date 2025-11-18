import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to Home</h1>
      <p>
        <Link href="/blogs">Check All Blogs</Link>
      </p>
    </>
  );
}
