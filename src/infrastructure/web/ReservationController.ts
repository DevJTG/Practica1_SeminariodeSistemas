import { Request, Response } from 'express';
import { CreateReservationUseCase } from '../../application/use-cases/CreateReservationUseCase';

export class ReservationController {
  constructor(private createReservationUseCase: CreateReservationUseCase) {}

  async createReservation(req: Request, res: Response): Promise<void> {
    try {
      const { customerName, serviceDate } = req.body;

      const newReservation = await this.createReservationUseCase.execute({
        customerName,
        serviceDate,
      });

      res.status(201).json({
        message: 'Reserva creada exitosamente',
        data: {
          id: newReservation.id,
          customerName: newReservation.customerName,
          serviceDate: newReservation.serviceDate,
          status: newReservation.status,
        },
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}