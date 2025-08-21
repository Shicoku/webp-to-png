const sharp = require("sharp");
const { createCanvas, loadImage } = require("canvas");
const fs = require("fs");

const imagePath = "input.webp";

async function processImage() {
  try {
    const pngBuffer = await sharp(imagePath).png().toBuffer();
    const img = await loadImage(pngBuffer);
    const canvas = createCanvas(img.width, img.height);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync("output.png", buffer);
  } catch (error) {
    console.error("画像の処理中にエラーが発生しました:", error);
  }
}

processImage();
