const express = require("express");
const path = require("path");
const fs = require("fs");

const DEFAULT_PORT = 3000;
const IMG_FILENAME = "photo.jpg";
const TEN_MINUTES_IN_MILLISECONDS = 10 * 60 * 1000;

const app = express();
const port = process.env.PORT || DEFAULT_PORT;

const isImageAlreadyDownloaded = () => {
  return fs.existsSync(path.join(__dirname, "images", IMG_FILENAME));
};

const downloadImage = async () => {
  const response = await fetch("https://picsum.photos/1200");

  if (!response.ok) {
    throw new Error(`Server crashed due to picsum error: ${response.status}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  fs.writeFileSync(path.join(__dirname, "images", IMG_FILENAME), Buffer.from(arrayBuffer));

  console.info(`${new Date().toISOString()}: File photo.jpg written successfully`);
};

if (!port) {
  throw new Error("Port value is missing");
}

(async () => {
  let shouldDownloadNewImage = false;

  if (!isImageAlreadyDownloaded()) {
    console.info("Server started but image is not found in filesystem. Downloading. . .");
    await downloadImage();
  }

  setInterval(() => {
    console.info("Ten minutes passed.");
    shouldDownloadNewImage = true;
  }, TEN_MINUTES_IN_MILLISECONDS);

  const server = app.listen(port, () => {
    console.info(`Server started in port ${server.address().port}`);
  });

  app.get("/", (request, response) => {
    response.sendFile(path.join(__dirname, "public", "index.html"));
  });

  app.get("/img", async (request, response) => {
    const currentImage = fs.readFileSync(path.join(__dirname, "images", IMG_FILENAME));

    if (shouldDownloadNewImage) {
      console.info("Ten minutes passed. Downloading new image for upcoming requests");
      await downloadImage();
      shouldDownloadNewImage = false;
    }

    response.type("jpg").send(currentImage);
  });

})();