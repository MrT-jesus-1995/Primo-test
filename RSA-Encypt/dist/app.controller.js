"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_service_1 = require("./app.service");
let AppController = class AppController {
    constructor(appService) {
        this.appService = appService;
    }
    async encrypt(body) {
        return this.appService.encryptData(body.payload);
    }
    async decrypt(body) {
        return this.appService.decryptData(body.data1, body.data2);
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Post)('get-encrypt-data'),
    (0, swagger_1.ApiBody)({
        type: Object,
        schema: {
            type: 'object',
            properties: {
                payload: { type: 'string', minLength: 0, maxLength: 2000 },
            },
            required: ['payload'],
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Encryption response' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "encrypt", null);
__decorate([
    (0, common_1.Post)('get-decrypt-data'),
    (0, swagger_1.ApiBody)({
        type: Object,
        schema: {
            type: 'object',
            properties: {
                data1: { type: 'string' },
                data2: { type: 'string' },
            },
            required: ['data1', 'data2'],
        },
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Decryption response' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "decrypt", null);
exports.AppController = AppController = __decorate([
    (0, swagger_1.ApiTags)('Encrypt'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [app_service_1.AppService])
], AppController);
//# sourceMappingURL=app.controller.js.map