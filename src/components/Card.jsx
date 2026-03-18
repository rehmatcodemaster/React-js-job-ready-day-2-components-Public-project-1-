import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div className="job-card">

      {/* Top Section */}
      <div className="job-card-top">
        <img
          className="company-logo"
          src={props.brandLogo}
          alt={props.company}
        />

        <button className="save-btn">
          Save <Bookmark size={18} />
        </button>
      </div>

      {/* Center */}
      <div className="job-card-center">
        <h3 className="company">
          {props.company} <span>{props.posted}</span>
        </h3>

        <h2 className="job-title">{props.post}</h2>

        <div className="tags">
          <span>{props.tag1}</span>
          <span>{props.tag2}</span>
        </div>
      </div>

      {/* Bottom */}
      <div className="job-card-bottom">
        <div className="salary">
          <h3>${props.pay}/hr</h3>
          <p>{props.location}</p>
        </div>

        <button className="apply-btn">Apply Now</button>
      </div>

    </div>
  );
};

export default Card;