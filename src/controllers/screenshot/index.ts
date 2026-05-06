import express from "express";
import { v2 as cloudinary } from "cloudinary";
import puppeteer from "puppeteer";

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.IMAGE_CLOUD_NAME || "",
  api_key: process.env.IMAGE_CLOUD_API_KEY || "",
  api_secret: process.env.IMAGE_CLOUD_API_SECRET || "",
});

router.post("/api/screenshot", async (req: any, res: any) => {
  const { url, slug } = req.body;
console.log("this is the lug and url", url, slug)
  if (!url || !slug) {
    return res.status(400).json({ error: "Missing url or slug" });
  }

  const browser = await puppeteer.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });

  const page = await browser.newPage();

  try {
    await page.setViewport({ width: 1220, height: 900 });
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    const buffer = await page.screenshot({ fullPage: false });

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          public_id: slug,
          folder: "folder_ss",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        },
      );

      // Push the buffer into the stream
      uploadStream.end(buffer);
    });

    console.log(
      "Screenshot uploaded to Cloudinary:",
      (result as any).secure_url,
    );
    res.json({ url: (result as any).secure_url });
  } catch (error: any) {
    console.error("Screenshot failed:", error);
    console.log("Cloudinary config check:", {
      cloud_name: process.env.IMAGE_CLOUD_NAME ? "SET" : "MISSING",
      api_key: process.env.IMAGE_CLOUD_API_KEY ? "SET" : "MISSING",
      api_secret: process.env.IMAGE_CLOUD_API_SECRET ? "SET" : "MISSING",
    });
    if (error.http_code === 401) {
      console.log("401 Error details:", error.message);
    }
    res.status(500).json({ error: "Screenshot or upload failed" });
    return;
  } finally {
    await browser.close();
  }
});

export default router;
