import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGeMA0GCSqGSIb3DQEBAQUAA4GMADCBiAKBgG0o0aKUjLARH9fFFYhT7o1iEBDn
CxZbUxKPLYmTXPLRuv51QPcf6EBsbF/hsRtDN0fJim7jSEKz9H7qvj6OSAdJRVer
w2BkyGwEmfm7JN+Gxql4gLuvmXq/jXlIgFqhUd6rH34vHe3fUH8sOh6Y4Dprd0tq
b/b/9ygeiaJpBAutAgMBAAE=
-----END PUBLIC KEY-----`;
const PRIVATE_KEY = `-----BEGIN RSA PRIVATE KEY-----
MIICWwIBAAKBgG0o0aKUjLARH9fFFYhT7o1iEBDnCxZbUxKPLYmTXPLRuv51QPcf
6EBsbF/hsRtDN0fJim7jSEKz9H7qvj6OSAdJRVerw2BkyGwEmfm7JN+Gxql4gLuv
mXq/jXlIgFqhUd6rH34vHe3fUH8sOh6Y4Dprd0tqb/b/9ygeiaJpBAutAgMBAAEC
gYBOJbje0cZejgPj7v5ZWO0hXqDt2NpBKSQx1zrckRkr5SYf4UWfJcKZzIVRpzup
rtc2l3x5olErH7Xb3qZQFoBNcN00ocNPeMAZ0tkbtjwEklHKV2hPB5XI32Rl1RwU
IYtNK7t1667N1CZwn7+h7XAhgGB6q6G1qNemImBYfi+sAQJBANQ6IEXBeV4vVic6
GWMCMcRvgHRxEiPQiD2XdXDUDkWvzsLmyWN2GRZNdsudhu7hatpPBCxJofOP3/t/
ZKSVlYECQQCDrJWoHdqbWcnzfUhr/3sk95KZpfiITKOD83oB5QP3JwSeJ2PGE0Ta
XIuGUEKa3r6KXqlIDm0sXtGzoUzpQsQtAkBRdyKORE9XdSpIEohONjhuZDLV/9Vr
xA+YPPyK3AvCelMPA9JIiLvmkMPKM2Tpa8Q9mtlKOtWdDhx3iRZUC0uBAkAUTfa9
9+yP7CaiL32NedYJe0vV+av7iKXmYRM9W41i/VdO9BAEqVACxCaXzaSXsSV8vOAp
xl+7adu4cXUkuzD5AkEAhhE0rxRl9LMRQAxFI4OgCoRd5mQfWhTEb3BbBZKE+svv
DluDfR/Tk6XciQnK+0WL+o84DqNn+1fyWe0MzTiDHw==
-----END RSA PRIVATE KEY-----`;

@Injectable()
export class AppService {
  encryptData(payload: string) {
    try {
      if (!payload || payload.length > 2000) {
        return { successful: false, error_code: 'INVALID_PAYLOAD', data: null };
      }
      // 1. Generate AES key
      const aesKey = crypto.randomBytes(32).toString('hex');
      // 2. Encrypt payload with AES key
      const iv = crypto.randomBytes(16);
      const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(aesKey, 'hex'), iv);
      let encrypted = cipher.update(payload, 'utf8', 'hex');
      encrypted += cipher.final('hex');
      const data2 = iv.toString('hex') + ':' + encrypted;
      // 3. Encrypt AES key with RSA private key
      const data1 = crypto.privateEncrypt(PRIVATE_KEY, Buffer.from(aesKey)).toString('base64');
      return { successful: true, error_code: '', data: { data1, data2 } };
    } catch (e) {
      console.error('Encryption error:', e);
      return { successful: false, error_code: 'ENCRYPT_ERROR', data: null };
    }
  }

  decryptData(data1: string, data2: string) {
    if (!data1 || !data2) {
      return { successful: false, error_code: 'INVALID_INPUT', data: null };
    }
    try {
      // 1. Decrypt AES key with RSA public key
      const aesKey = crypto.publicDecrypt(PUBLIC_KEY, Buffer.from(data1, 'base64')).toString();
      // 2. Decrypt payload with AES key
      const [ivHex, encrypted] = data2.split(':');
      const iv = Buffer.from(ivHex, 'hex');
      const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(aesKey, 'hex'), iv);
      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      return { successful: true, error_code: '', data: { payload: decrypted } };
    } catch (e) {
      return { successful: false, error_code: 'DECRYPT_ERROR', data: null };
    }
  }
}
