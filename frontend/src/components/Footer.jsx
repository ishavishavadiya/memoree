import React from "react";

const Footer = () => (
  <footer style={footer}>
    <p>© 2025 Memoré. All rights reserved.</p>
  </footer>
);

const footer = {
  textAlign: "center",
  padding: "1rem",
  color: "rgba(99, 95, 95, 0.6)",
  marginTop: "auto",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
};

export default Footer;
