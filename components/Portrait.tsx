"use client";

import InkInteraction from "./visual/InkInteraction";

export default function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-frame">
        <div className="portrait-index">
          01
        </div>

        <div className="portrait-image-wrapper">
          <img
            src="/photo/profile.png"
            alt="Abhyodaya Pratap Singh"
            className="portrait-image"
          />

          <InkInteraction />
        </div>

        <div className="portrait-mark">
          墨
        </div>

        <div className="portrait-caption">
          SOFTWARE / 2026
        </div>
      </div>

      <div className="portrait-slash" />
    </div>
  );
}