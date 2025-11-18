import React from "react";

export default async function Feature({ params }) {
  const paramsObj = await params;
  const { slug } = paramsObj;
  return <h2>docs/{slug?.join("/")}</h2>;
}
