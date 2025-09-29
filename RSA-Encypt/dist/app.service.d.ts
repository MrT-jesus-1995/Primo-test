export declare class AppService {
    encryptData(payload: string): {
        successful: boolean;
        error_code: string;
        data: {
            data1: string;
            data2: string;
        };
    };
    decryptData(data1: string, data2: string): {
        successful: boolean;
        error_code: string;
        data: {
            payload: string;
        };
    };
}
