import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

process.env.DB_PATH = ":memory:";
const { default: app } = await import("../src/app.js");
const { default: db } = await import("../src/db.js");

before(() => db.prepare("DELETE FROM projects").run());
after(() => db.close());

test("health endpoint returns API status", async () => {
  const response = await request(app).get("/api/health");
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
});

test("creates and lists a project", async () => {
  const created = await request(app).post("/api/projects").send({
    name: "Regional Product Launch", owner: "Project Office",
    business_unit: "BU-West", category: "Product Development",
    currency: "INR", budget_amount: 125000,
    start_date: "2026-12-01", target_date: "2027-06-30",
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.status, "planned");
  const listed = await request(app).get("/api/projects");
  assert.equal(listed.status, 200);
  assert.equal(listed.body.items.length, 1);
});

test("rejects target date before start date", async () => {
  const response = await request(app).post("/api/projects").send({
    name: "Invalid Dates Project", owner: "Owner", business_unit: "BU",
    category: "Operations", start_date: "2027-01-10", target_date: "2027-01-01",
  });
  assert.equal(response.status, 400);
});

test("updates project status", async () => {
  const created = await request(app).post("/api/projects").send({
    name: "Status Change Project", owner: "Owner", business_unit: "BU",
    category: "Operations",
  });
  const updated = await request(app).patch(`/api/projects/${created.body.id}`).send({ status: "in_progress" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.status, "in_progress");
});

test("rejects unknown project status", async () => {
  const response = await request(app).patch("/api/projects/1").send({ status: "magic" });
  assert.equal(response.status, 400);
});
