import React from "react";
import sampleVideo from "../assets/process.mp4";

export default function Process() {
  return (
    <section
      id="process"
      className="h-[100vh] bg-[#fffaf0] flex flex-col items-center justify-center px-4 relative"
    >
      <h2 className="text-4xl md:text-6xl font-bold text-[#5c4931] text-center max-w-3xl mb-8">
        🌻 Our Creative Process
      </h2>

      <video
        src={sampleVideo}
        autoPlay
        muted
        loop
        playsInline
        className="w-[40vw] h-[22.5vw] rounded-xl object-cover shadow-lg"
        style={{
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      />
    </section>
  );
}
