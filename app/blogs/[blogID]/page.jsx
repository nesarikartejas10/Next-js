export default async function Blog({ params }) {
  const { blogID } = await params;
  console.log(blogID);

  /* http://localhost:3000/blogs/6

   which means ==>

  let params = {
    blogID: "6",
  }; */

  return (
    <>
      <h2>This is blog {blogID}</h2>
    </>
  );
}
