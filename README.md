# Screenshotty

Screenshot API - Capture webpages with Puppeteer, upload to Cloudinary.

## Features

- POST /api/screenshot { url, slug } → Cloudinary image URL
- Headless screenshots (1220x900 viewport)
- Production Puppeteer args
- Validation & error handling

## Quick Start

```bash
git clone https://github.com/yourusername/screenshotty.git
cd screenshotty
npm install
cp .env.example .env
# Edit .env with Cloudinary creds
npm run dev
```

Test:

```bash
curl -X POST http://localhost:8080/api/screenshot \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://example.com","slug":"example-ss"}'
```

## Environment Variables

- `IMAGE_CLOUD_NAME`
- `IMAGE_CLOUD_API_KEY`
- `IMAGE_CLOUD_API_SECRET`
- `PORT=8080`

## API

**POST /api/screenshot**
Body: `{ "url": "https://...", "slug": "unique-id" }`
Response: `{ "url": "cloudinary-url" }`

## Development

- `npm run dev` (nodemon + ts-node)
- `npm run build` (tsc)
- `npm start` (prod)
- `npm test` (jest)
- `npm run lint`

## Deployment

Deploy to Vercel/Render/DigitalOcean. Set env vars.

## License

MIT
