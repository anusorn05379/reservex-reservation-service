import { FastifyInstance } from 'fastify';
import { randomUUID } from 'node:crypto';
import { createReservationSchema } from '../schemas/reservation.schema.js';
import { publishReservationRequested } from '../lib/rabbitmq.js';
import { ReservationRequestedEvent } from '../types/reservation-event.js';

export async function reservationRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    return { service: 'reservation-service', status: 'ok' };
  });

  app.post('/reservations', async (request, reply) => {
    const parsed = createReservationSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        message: 'Invalid request body',
        errors: parsed.error.flatten()
      });
    }

    const event: ReservationRequestedEvent = {
      reservationId: randomUUID(),
      userId: parsed.data.userId,
      productId: parsed.data.productId,
      qty: parsed.data.qty,
      status: 'REQUESTED',
      createdAt: new Date().toISOString()
    };

    await publishReservationRequested(event);

    return reply.status(202).send({
      message: 'Reservation request accepted',
      data: event
    });
  });
}