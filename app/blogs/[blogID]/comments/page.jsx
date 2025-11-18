import React from "react";

const Comments = async ({ params }) => {
  const paramsObj = await params;
  const { blogID } = paramsObj;

  return (
    <>
      <h2>
        All comments on blog <i>{blogID}</i>
      </h2>
    </>
  );
};

export default Comments;
