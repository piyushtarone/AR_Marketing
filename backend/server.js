const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const QRCode = require("qrcode");

const app = express();
const PORT = 5000;
const HOST_IP = "192.168.1.3";
const FRONTEND_BASE_URL = "https://ally-unregulated-jenise.ngrok-free.dev";

app.use(cors());

// Serve QR images
app.use("/qr", express.static(path.join(__dirname, "qr")));

// Serve videos SAFELY
app.get("/video/:name", (req, res) => {
  const videoPath = path.join(__dirname, "videos", `${req.params.name}.mp4`);

  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("Video not found");
  }

  res.sendFile(videoPath);
});

// Generate QR
app.get("/generate-qr/:videoName", async (req, res) => {
  const { videoName } = req.params;
  const frontendURL = `${FRONTEND_BASE_URL}/?video=${videoName}`;
  const qrDir = path.join(__dirname, "qr");

  if (!fs.existsSync(qrDir)) fs.mkdirSync(qrDir);

  const qrPath = path.join(qrDir, `${videoName}.png`);

  await QRCode.toFile(qrPath, frontendURL, { width: 500, margin: 2 });

  res.json({
    message: "QR generated",
    qr_url: `http://${HOST_IP}:5000/qr/${videoName}.png`,
    target_url: frontendURL
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://${HOST_IP}:${PORT}`);
});
