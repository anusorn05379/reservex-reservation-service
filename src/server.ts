// โหลด environment variables จากไฟล์ .env
// เช่น PORT, RABBITMQ_URL
import 'dotenv/config';

// import function ที่ใช้สร้าง app
import { buildApp } from './app.js';

// อ่านค่า PORT จาก .env
// ถ้าไม่มี ให้ใช้ 3001
const PORT = Number(process.env.PORT || 3001);

// สร้าง async function ชื่อ start
// เอาไว้เริ่ม server
async function start() {
  // สร้าง app instance
  const app = buildApp();

  try {
    // สั่งให้ app เริ่ม listen ที่ port ที่กำหนด
    // host: '0.0.0.0' ทำให้เข้าถึงได้จากภายนอก container ได้ด้วย
    await app.listen({ port: PORT, host: '0.0.0.0' });

    // log ว่า server รันแล้ว
    console.log(`reservation-service running on port ${PORT}`);
  } catch (error) {
    // ถ้า start server ไม่ได้ ให้ log error
    app.log.error(error);

    // แล้วปิด process ด้วย code 1
    process.exit(1);
  }
}

// เรียกใช้ function start
start();