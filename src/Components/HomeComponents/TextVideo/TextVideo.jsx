import React from "react";
import video from "../../../assets/TextVideo/VeryWell.mp4";

const TextVideo = () => {
  return (
    <div className="flex font-montserrat justify-center items-center ">
      {/* SVG Mask */}
      <svg
        viewBox="0 0 1300 800"
        className="cursor-allowed w-full max-w-6xl h-auto"
      >
        <defs>
          <mask id="text-mask" maskUnits="userSpaceOnUse">
            {/* White text = visible, black = hidden */}
            <text
              x="50%"
              y="45%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="200"
              fontWeight="900"
              fill="white"
            >
              SoftLixx
            </text>
            <text
              x="50%"
              y="70%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="200"
              fontWeight="900"
              fill="white"
            >
              Technology
            </text>
          </mask>
        </defs>

        {/* Video clipped by mask */}
        <foreignObject width="100%" height="100%" mask="url(#text-mask)">
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </foreignObject>
      </svg>
    </div>
  );
};

export default TextVideo;
