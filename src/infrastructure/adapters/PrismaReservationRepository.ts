import { PrismaClient } from '@prisma/client';
import { Reservation } from '../../domain/entities/Reservation';
import { ReservationRepository } from '../../domain/ports/ReservationRepository';

const prisma = new PrismaClient();

export class PrismaReservationRepository implements ReservationRepository {
  async save(reservation: Reservation): Promise<Reservation> {
    try {
      const created = await prisma.reservation.create({
        data: {
          customerName: reservation.customerName,
          serviceDate: reservation.serviceDate,
          status: reservation.status,
        },
      });

      console.log(`[PRISMA] Reserva guardada con ID ${created.id}`);
      return new Reservation(
        created.id,
        created.customerName,
        created.serviceDate,
        created.status as 'PENDING' | 'CONFIRMED' | 'CANCELLED'
      );
    } catch (error) {
      console.error('Error al guardar en Prisma:', error);
      throw new Error('No se pudo guardar la reserva en la base de datos');
    }
  }

  async findById(id: string): Promise<Reservation | null> {
    try {
      const found = await prisma.reservation.findUnique({
        where: { id }
      });

      if (!found) return null;

      return new Reservation(
        found.id,
        found.customerName,
        found.serviceDate,
        found.status as 'PENDING' | 'CONFIRMED' | 'CANCELLED'
      );
    } catch (error) {
      console.error('Error al buscar en Prisma:', error);
      return null;
    }
  }
}