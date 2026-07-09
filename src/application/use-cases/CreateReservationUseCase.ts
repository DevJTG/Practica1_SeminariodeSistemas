import { Reservation } from '../../domain/entities/Reservation';
import { ReservationRepository } from '../../domain/ports/ReservationRepository';

export interface CreateReservationInput {
  customerName: string;
  serviceDate: string;
}

export class CreateReservationUseCase {
  constructor(private reservationRepository: ReservationRepository) {}

  async execute(input: CreateReservationInput): Promise<Reservation> {
    const serviceDate = new Date(input.serviceDate);
    if (isNaN(serviceDate.getTime())) {
      throw new Error('Fecha inválida');
    }

    const newReservation = Reservation.create(input.customerName, serviceDate);
    const savedReservation = await this.reservationRepository.save(newReservation);
    
    return savedReservation;
  }
}