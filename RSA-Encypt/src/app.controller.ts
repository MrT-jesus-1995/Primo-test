import { Controller, Post, Body } from '@nestjs/common';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Encrypt')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('get-encrypt-data')
  @ApiBody({
    type: Object,
    schema: {
      type: 'object',
      properties: {
        payload: { type: 'string', minLength: 0, maxLength: 2000 },
      },
      required: ['payload'],
    },
  })
  @ApiResponse({ status: 200, description: 'Encryption response' })
  async encrypt(@Body() body: { payload: string }) {
    return this.appService.encryptData(body.payload);
  }

  @Post('get-decrypt-data')
  @ApiBody({
    type: Object,
    schema: {
      type: 'object',
      properties: {
        data1: { type: 'string' },
        data2: { type: 'string' },
      },
      required: ['data1', 'data2'],
    },
  })
  @ApiResponse({ status: 200, description: 'Decryption response' })
  async decrypt(@Body() body: { data1: string; data2: string }) {
    return this.appService.decryptData(body.data1, body.data2);
  }
}
