import React from "react";
import "./Section.css";
import Form from "./Form/Form";
import Picture from "./Picture/Picture";

const Section = () => {
  return (
    <div className="section">
      <Form />
      <Picture />
    </div>
  );
};

export default Section;