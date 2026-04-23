import React from "react";
import "./Picture.css";
import contactImg from "./contact.jpg"; // put image in same folder

const Picture = () => {
  return (
    <div className="picture">
      <img src={contactImg} alt="contact" />
    </div>
  );
};

export default Picture;