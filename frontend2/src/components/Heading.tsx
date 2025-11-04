import React from "react";

type HeadingProps = {
  label: string;
};

const Heading: React.FC<HeadingProps> = ({ label }) => {
  return <h1 className="text-2xl font-bold mb-2">{label}</h1>;
};

export default Heading;
