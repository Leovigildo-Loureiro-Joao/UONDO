import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import { AppModule } from "../src/app.module";
import { describe, it } from "node:test";

const request = require("supertest");

describe("App (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );

    await app.init();
  });

  afterAll(async () => {
    if (app) await app.close();
  });

  describe("POST /auth/sing_in", () => {
    it("deve retornar 400 com body vazio (validacao DTO)", () => {
      return request(app.getHttpServer())
        .post("/auth/sing_in")
        .send({})
        .expect(400);
    });

    it("deve retornar 403 com email inexistente", () => {
      return request(app.getHttpServer())
        .post("/auth/sing_in")
        .send({ email: "naoexiste@test.com", password: "qualquer123" })
        .expect(403);
    });
  });

  describe("POST /chamados/abrir_chamado", () => {
    it("deve retornar 400 com body vazio (validacao)", () => {
      return request(app.getHttpServer())
        .post("/chamados/abrir_chamado")
        .send({})
        .expect(400);
    });
  });
});
function beforeAll(arg0: () => Promise<void>) {
  throw new Error("Function not implemented.");
}

function afterAll(arg0: () => Promise<void>) {
  throw new Error("Function not implemented.");
}

