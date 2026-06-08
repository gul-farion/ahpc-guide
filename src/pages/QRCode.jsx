import React from "react";
import { Helmet } from "react-helmet-async";
// qrcode.react provides named components; we use QRCodeCanvas as the default QR component
import { QRCodeCanvas as QRCode } from "qrcode.react";
import { motion } from "framer-motion";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Adjust this URL to the actual deployed location when you have one.
const SITE_URL = window.location.origin;

const QRCodePage = () => (
  <motion.main
    className="qr-page"
    initial="hidden"
    animate="visible"
    variants={pageVariants}
    style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "2rem" }}
  >
    <Helmet>
      <title>QR Code – AHPC Guide</title>
      <meta name="description" content="Scan this QR code to open the mobile‑first campus guide." />
    </Helmet>
    <h1 style={{ marginBottom: "1rem" }}>Scan to open on your phone</h1>
    <QRCode value={SITE_URL} size={256} level="H" includeMargin={true} />
    <p style={{ marginTop: "1rem", textAlign: "center" }}>
      Or share the link: <a href={SITE_URL}>{SITE_URL}</a>
    </p>
  </motion.main>
);

export default QRCodePage;
