// import Fastify function สำหรับสร้าง server
import Fastify from 'fastify';

// import routes ของ reservation
import { reservationRoutes } from './routes/reservation.route.js';

// function นี้เอาไว้สร้าง app instance
// แยกออกมาจาก server.ts จะทำให้ test ง่ายขึ้น
export function buildApp() {
  // สร้าง Fastify app
  // logger: true = เปิด log ของ Fastify
  const app = Fastify({ logger: true });

  // ลงทะเบียน routes เข้ากับ app
  app.register(reservationRoutes);

  // คืน app กลับไปให้ไฟล์อื่นใช้
  return app;
}