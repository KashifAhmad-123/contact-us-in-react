import React from "react";

const Input = ({ type, placeholder, required }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      required={required}
    />
  );
};

export default Input;