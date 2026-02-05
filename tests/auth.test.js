const request = require("supertest");
const app = require("../src/app");
const mongoose = require("mongoose");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Authentication Endpoints", () => {
  it("should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      username: "testuser",
      email: "testuser@example.com",
      password: "Password123!",
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("message", "User registered successfully");
  });
});

it("should login an existing user", async () => {
  const res = await request(app).post("/api/auth/login").send({
    email: "testuser@example.com",
    password: "Password123!",
  });
  expect(res.statusCode).toEqual(200);
  expect(res.body).toHaveProperty("token");
});
