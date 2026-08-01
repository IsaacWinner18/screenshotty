# 📸 Screenshotty API

An automated, headless browser microservice that captures webpage screenshots and streams them directly to Cloudinary for instant, scalable hosting.

## 🚀 The Problem It Solves
When building applications that need to display dynamic link previews, portfolio thumbnails, or visual website monitoring, generating and storing screenshots can be resource-intensive. **Screenshotty** solves this by providing a lightweight API that spins up a headless browser, navigates to a URL, captures the viewport, and pipes the image buffer directly to Cloudinary—all without ever touching the local disk.

## 💻 Tech Stack
- **Backend Framework**: Node.js, Express.js
- **Browser Automation**: Puppeteer
- **Cloud Storage**: Cloudinary API
- **Language**: TypeScript
- **Testing**: Jest, Supertest

## 🏗️ Architecture
1. **Client Request**: Sends a `POST` request to `/api/screenshot` with a target `url` and a unique `slug`.
2. **Headless Browser**: Puppeteer launches a lightweight Chromium instance with production-ready flags (`--no-sandbox`, `--disable-dev-shm-usage`).
3. **Capture**: The browser navigates to the target URL, waits for network activity to settle (`networkidle2`), and captures a 1220x900 viewport screenshot in-memory as a buffer.
4. **Direct Stream Upload**: The image buffer is piped directly into Cloudinary's upload stream, bypassing the local filesystem for faster processing and lower memory footprint.
5. **Response**: The API returns the secure Cloudinary image URL to the client.

## 🖼️ Screenshots
> **Note to self:** Replace these placeholders with actual screenshots!
- ![API Response Example](https://via.placeholder.com/800x400.png?text=Postman+API+Response)
- ![Cloudinary Dashboard](https://via.placeholder.com/800x400.png?text=Cloudinary+Uploads)

## 🔗 Demo Link
> **Live API:** [Insert Live Render/Vercel URL here]
> **GitHub Repository:** [IsaacWinner18/screenshotty](https://github.com/IsaacWinner18/screenshotty)

## 🧠 Challenges Solved
- **Memory Management in Production**: Launching full browsers on cloud servers is memory-heavy. I optimized Puppeteer's launch arguments (`--no-sandbox`, `--disable-dev-shm-usage`) to ensure the Chromium process runs smoothly in constrained cloud environments.
- **Disk I/O Bottlenecks**: By utilizing Node.js Streams and Cloudinary's `upload_stream`, the application processes the image buffer entirely in-memory. This eliminates slow disk read/write operations and reduces server storage requirements to zero.
- **Dynamic Content Loading**: The API uses Puppeteer's `networkidle2` wait condition to ensure SPAs (Single Page Applications) and slow-loading assets are fully rendered before capturing the screenshot.
- **Robust Error Handling**: Implemented comprehensive try-catch blocks to gracefully handle network timeouts, invalid URLs, and Cloudinary configuration issues, preventing server crashes and silent failures.

## 🛠️ Quick Start

```bash
# Clone the repository
git clone https://github.com/IsaacWinner18/screenshotty.git
cd screenshotty

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your Cloudinary credentials and PORT

# Start the development server
npm run dev
```

### Test the API
```bash
curl -X POST http://localhost:5000/api/screenshot \
  -H "Content-Type: application/json" \
  -d '{"url":"https://github.com","slug":"github-home-preview"}'
```

---
*Hi there! If you are a recruiter looking at this, **Screenshotty** demonstrates my ability to design microservices, manage headless browser resources, handle memory streams efficiently, and integrate third-party cloud architectures.*
