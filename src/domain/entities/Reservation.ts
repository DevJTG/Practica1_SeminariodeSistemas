export class Reservation {
  // Constructor público para poder crear instancias
  constructor(
    public readonly id: string | null,
    public readonly customerName: string,
    public readonly serviceDate: Date,
    public readonly status: 'PENDING' | 'CONFIRMED' | 'CANCELLED'
  ) {}

  // Método de fábrica para crear nuevas reservas
  static create(customerName: string, serviceDate: Date): Reservation {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const serviceDateOnly = new Date(serviceDate);
    serviceDateOnly.setHours(0, 0, 0, 0);

    if (serviceDateOnly < today) {
      throw new Error('No se puede crear una reserva para una fecha anterior a hoy');
    }

    return new Reservation(null, customerName, serviceDate, 'PENDING');
  }

  // Método para confirmar
  confirm(): Reservation {
    if (this.status === 'CANCELLED') {
      throw new Error('No se puede confirmar una reserva cancelada');
    }
    return new Reservation(this.id, this.customerName, this.serviceDate, 'CONFIRMED');
  }

  // Método para cancelar
  cancel(): Reservation {
    if (this.status === 'CONFIRMED') {
      throw new Error('No se puede cancelar una reserva ya confirmada');
    }
    return new Reservation(this.id, this.customerName, this.serviceDate, 'CANCELLED');
  }
}