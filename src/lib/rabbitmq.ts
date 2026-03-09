import amqp from 'amqplib';
import { ReservationRequestedEvent } from '../types/reservation-event.js';

const RABBITMQ_URL =
  process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672';

const QUEUE_NAME =
  process.env.RABBITMQ_QUEUE || 'reservation_queue';

export async function publishReservationRequested(
  message: ReservationRequestedEvent
) {
  const connection = await amqp.connect(RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertQueue(QUEUE_NAME, { durable: false });

  channel.sendToQueue(
    QUEUE_NAME,
    Buffer.from(JSON.stringify(message)),
  );

  setTimeout(async () => {
    await channel.close();
    await connection.close();
  }, 500);
}