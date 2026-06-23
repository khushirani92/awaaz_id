import React from "react";
import { QRCodeCanvas } from "qrcode.react";

const QRPassport = () => {
  const userData = "Awaaz ID | Verified Digital Identity";

  return (
    <div className="qr-container">

      <div className="qr-card">

        <h2>🪪 Digital Identity Passport</h2>

        <p className="status">✔ Verified Citizen</p>

        <div className="qr-box">
          <QRCodeCanvas value={userData} size={160} />
        </div>

        <div className="info">
          <p><b>Name:</b> Awaaz User</p>
          <p><b>ID:</b> AID-2026-7845</p>
          <p><b>Status:</b> Active</p>
        </div>

        <button className="btn">Download Passport</button>

      </div>

    </div>
  );
};

export default QRPassport;