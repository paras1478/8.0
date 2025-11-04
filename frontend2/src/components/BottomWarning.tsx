import React from "react";
import { Link } from "react-router-dom";

type BottomWarningProps = {
  label: string;
  to: string;
};

const BottomWarning: React.FC<BottomWarningProps> = ({ label, to }) => {
  return (
    <p className="mt-4 text-sm">
      {label} <Link to={to} className="text-blue-500 underline">Sign in</Link>
    </p>
  );
};

export default BottomWarning;
