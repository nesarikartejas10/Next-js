import Link from "next/link";

export const metadata = {
  title: "SEO",
};

const SEO = () => {
  return (
    <>
      <h2>SEO Services</h2>
      <Link href="/services">Go to Services</Link>
    </>
  );
};

export default SEO;
