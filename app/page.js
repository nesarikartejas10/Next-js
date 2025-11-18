import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to Home</h1>
      <ul>
        <li>
          <Link href="/blogs">Check Blogs</Link>
        </li>
        <li>
          <Link href="/docs">Check Docs</Link>
        </li>
      </ul>
    </>
  );
}
