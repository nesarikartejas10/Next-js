import { notFound } from "next/navigation";

export default async function Blog({ params }) {
  const { blogID } = await params;

  if (isNaN(blogID)) {
    notFound();
  }

  return (
    <>
      <h2>This is blog {blogID}</h2>
    </>
  );
}
