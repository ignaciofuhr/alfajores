import { PrismaClient, OrderStatus, ProductionStatus } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  await prisma.order.deleteMany();
  await prisma.productionBatch.deleteMany();
  await prisma.productionBatch.createMany({ data: [
    { title: 'Lote 1', status: ProductionStatus.DOUGH_FREEZER, estimatedQuantity: 'Aprox. 24 tapas', position: 0 },
    { title: 'Lote 2', status: ProductionStatus.COOKIES_FRIDGE, estimatedQuantity: '24 tapas', position: 0 },
    { title: 'Lote 3', status: ProductionStatus.BAKED_COOKIES, estimatedQuantity: '24 tapas', position: 0 },
    { title: 'Lote 4', status: ProductionStatus.ALFAJORES_READY, estimatedQuantity: '12 alfajores', position: 0 },
    { title: 'Lote 5', status: ProductionStatus.BOXES_READY, estimatedQuantity: '2 cajas de 6', position: 0 },
  ]});
  await prisma.order.createMany({ data: [
    { customerName: 'María', deliveryDate: 'viernes', deliveryPlace: 'Hauptbahnhof', quantity: '1 caja de 6', price: 10, status: OrderStatus.PENDING },
    { customerName: 'Laura', deliveryDate: 'sábado', deliveryPlace: 'Ostbahnhof', quantity: '2 cajas de 6', price: 20, status: OrderStatus.DELIVERED },
  ]});
}
main().finally(async () => prisma.$disconnect());
