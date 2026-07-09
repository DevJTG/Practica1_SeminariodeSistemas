import { Reservation } from '../entities/Reservation';

export interface ReservationRepository {
  save(reservation: Reservation): Promise<Reservation>;
  findById(id: string): Promise<Reservation | null>;
}