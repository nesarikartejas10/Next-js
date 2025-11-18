export default async function Blog({ params }) {
  const paramsObj = await params;
  const { blogID } = paramsObj;
  return (
    <>
      <h2>This is Blog {blogID}</h2>
    </>
  );
}
