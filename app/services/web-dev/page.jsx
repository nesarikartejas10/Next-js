import Link from "next/link";

export const metadata = {
  title: {
    absolute: "Web-Dev",
  },
};

const WebDev = () => {
  return (
    <>
      <h2>Web Development Service</h2>
      <Link href="/services">Go to Services</Link>
    </>
  );
};

export default WebDev;
