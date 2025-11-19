export async function generateMetadata({ params }) {
  const { blogID } = await params;
  return {
    title: `Blogs ${blogID}`,
  };
}

export default async function Blog({ params }) {
  const { blogID } = await params;
  console.log(blogID);

  return (
    <>
      <h2>This is blog {blogID}</h2>
    </>
  );
}
