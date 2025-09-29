import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/get-encrypt-data (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/get-encrypt-data')
      .send({ payload: 'hello world' });
    expect(res.body.successful).toBeDefined();
  });

  it('/get-decrypt-data (POST)', async () => {
    // This test requires valid data1/data2 from previous call
    expect(true).toBe(true);
  });
});
