import { Reservation } from '../../domain/entities/Reservation';
import { ReservationRepository } from '../../domain/ports/ReservationRepository';

export class InMemoryReservationRepository implements ReservationRepository {
  private reservations: Reservation[] = [];
  private currentId = 1;

  async save(reservation: Reservation): Promise<Reservation> {
    const newReservation = new Reservation(
      String(this.currentId++),
      reservation.customerName,
      reservation.serviceDate,
      reservation.status
    );
    this.reservations.push(newReservation);
    console.log(`[MEMORY] Reserva guardada con ID ${newReservation.id}`);
    return newReservation;
  }

  async findById(id: string): Promise<Reservation | null> {
    const found = this.reservations.find(r => r.id === id);
    return found || null;
  }
}