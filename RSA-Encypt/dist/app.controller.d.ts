import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    encrypt(body: {
        payload: string;
    }): Promise<{
        successful: boolean;
        error_code: string;
        data: {
            data1: string;
            data2: string;
        };
    }>;
    decrypt(body: {
        data1: string;
        data2: string;
    }): Promise<{
        successful: boolean;
        error_code: string;
        data: {
            payload: string;
        };
    }>;
}
