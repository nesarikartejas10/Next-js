import React from "react";

const Comment = async ({ params }) => {
  const paramsObj = await params;
  const { blogID, commentID } = paramsObj;

  return (
    <>
      <h2>
        This is comment {commentID} on blog {blogID}
      </h2>
    </>
  );
};

export default Comment;
