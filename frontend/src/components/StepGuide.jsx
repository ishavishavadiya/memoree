import React from "react";

const StepGuide = () => {
  const steps = [
    { title: "Secure Storage", text: "Your memories are safely encrypted and stored until unlock time." },
    { title: "Timed Release", text: "Set any future date to unlock your precious memories." },
    { title: "Relive Moments", text: "Get a nostalgic reminder and open your digital time capsule." },
  ];

  return (
    <div style={container}>
      {steps.map((s, i) => (
        <div key={i} style={card}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  );
};

const container = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "2rem",
  margin: "4rem 0",
  color: "white",
};

const card = {
  width: "280px",
  padding: "1.5rem",
  borderRadius: "20px",
  backdropFilter: "blur(12px)",
  background: "rgba(255,255,255,0.1)",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  textAlign: "center",
};

export default StepGuide;
