import React from "react";

type SubHeadingProps = {
  label: string;
};

const SubHeading: React.FC<SubHeadingProps> = ({ label }) => {
  return <p className="text-gray-600 mb-4">{label}</p>;
};

export default SubHeading;
