import { Test, TestingModule } from "@nestjs/testing";
import { beforeEach, describe, it } from "node:test";

import { PrismaClient } from "../generated/prisma/client";
import { AppModule } from "../src/app.module";


describe('App e2e',()=>{
  PrismaClient
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

  });
  it.todo("should pass")
})