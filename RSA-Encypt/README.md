# RSA-Encypt NestJS API

## How to Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the service:
   ```bash
   npm run start
   ```
3. API docs available at [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Endpoints

- POST `/get-encrypt-data`
- Invoke-WebRequest -Uri "http://localhost:3000/get-encrypt-data" -Method POST -Headers @{ "Content-Type" = "application/json" } -Body '{"payload":"hello world"}'
- POST `/get-decrypt-data`
- Invoke-WebRequest -Uri "http://localhost:3000/get-decrypt-data" -Method POST -Headers @{ "Content-Type" = "application/json" } -Body '{"data1":"<data1>","data2":"<data2>"}'

## Testing

```bash
npm test
```
