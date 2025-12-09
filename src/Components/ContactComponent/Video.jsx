import React from "react";
import video from "../../assets/Contact/ANIM_PERSO_24fps.mp4";

const Video = () => {
  return (
    <section className="my-20" aria-label="Project Video Section">
      <main className="container">
        <figure className="w-[90%] m-auto">
          <video
            src={video}
            autoPlay={true} // Play automatically
            loop={true} // Repeat video
            muted={true} // Set to true if you want autoplay to work across browsers
           
            className="w-full h-auto rounded-lg"
          >
            
          </video>
          <figcaption className="sr-only">
            Video demonstration of the project
          </figcaption>
        </figure>
      </main>
    </section>
  );
};

export default Video;
