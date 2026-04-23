import React from "react";

const TextArea = ({ placeholder, required }) => {
  return <textarea placeholder={placeholder} required={required} rows="4" />;
};

export default TextArea;
