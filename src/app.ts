import express from 'express';
import { CreateReservationUseCase } from './application/use-cases/CreateReservationUseCase';
import { ReservationController } from './infrastructure/web/ReservationController';
import { InMemoryReservationRepository } from './infrastructure/adapters/InMemoryReservationRepository';
// import { PrismaReservationRepository } from './infrastructure/adapters/PrismaReservationRepository';

const app = express();
app.use(express.json());

// ✅ RUTA RAÍZ PARA VERIFICAR QUE EL SERVIDOR FUNCIONA
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Servidor de Reservas funcionando correctamente',
    endpoints: {
      'POST /api/reservations': 'Crear una nueva reserva',
      'GET /health': 'Verificar estado del servidor'
    }
  });
});

// ✅ RUTA DE SALUD PARA VERIFICAR EL ESTADO DEL SERVIDOR
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Inyección de dependencias
const reservationRepository = new InMemoryReservationRepository();
// const reservationRepository = new PrismaReservationRepository();

const createReservationUseCase = new CreateReservationUseCase(reservationRepository);
const reservationController = new ReservationController(createReservationUseCase);

// Rutas de la API
app.post('/api/reservations', (req, res) => reservationController.createReservation(req, res));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📋 Rutas disponibles:`);
  console.log(`   GET  /                - Información del servidor`);
  console.log(`   GET  /health          - Verificar estado`);
  console.log(`   POST /api/reservations - Crear reserva`);
});