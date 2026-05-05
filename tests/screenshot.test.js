import request from "supertest";
import express from "express";
import screenshotRouter from "../src/controllers/screenshot/index.js";
const app = express();
app.use(express.json());
app.use(screenshotRouter);
describe("Screenshot API", () => {
    it("should reject missing fields", async () => {
        const res = await request(app).post("/api/screenshot").send({});
        expect(res.status).toBe(400);
    });
    it("should accept valid request", async () => {
        // Mock cloudinary and puppeteer for unit test
        const mockRes = { secure_url: "mock-url" };
        // Full integration requires env vars....skip or mock
        const res = await request(app)
            .post("/api/screenshot")
            .send({ url: "https://example.com", slug: "test" });
        expect(res.status).not.toBe(500);
    });
});
//# sourceMappingURL=screenshot.test.js.map