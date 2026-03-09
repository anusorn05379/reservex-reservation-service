export interface ReservationRequestedEvent {
  reservationId: string;
  userId: string;
  productId: string;
  qty: number;
  status: 'REQUESTED';
  createdAt: string;
}