'use server';
import { revalidatePath } from 'next/cache';
import { OrderStatus, PaymentMethod, ProductionStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';

const prodStatuses = Object.values(ProductionStatus);
const orderStatuses = Object.values(OrderStatus);
const paymentMethods = Object.values(PaymentMethod);
function str(formData: FormData, key: string) { return String(formData.get(key) ?? '').trim(); }
function requireText(v: string, msg: string) { if (!v) throw new Error(msg); return v; }

export async function saveProductionBatch(formData: FormData) {
  const id = str(formData, 'id');
  const status = str(formData, 'status') as ProductionStatus;
  if (!prodStatuses.includes(status)) throw new Error('Estado de producción inválido.');
  const data = {
    title: requireText(str(formData, 'title'), 'El título es obligatorio.'),
    estimatedQuantity: requireText(str(formData, 'estimatedQuantity'), 'La cantidad estimada es obligatoria.'),
    notes: str(formData, 'notes') || null,
    status,
  };
  if (id) await prisma.productionBatch.update({ where: { id }, data });
  else {
    const last = await prisma.productionBatch.findFirst({ where: { status }, orderBy: { position: 'desc' } });
    await prisma.productionBatch.create({ data: { ...data, position: (last?.position ?? -1) + 1 } });
  }
  revalidatePath('/');
}
export async function deleteProductionBatch(id: string) { await prisma.productionBatch.delete({ where: { id } }); revalidatePath('/'); }
export async function moveProductionBatch(id: string, status: ProductionStatus, position: number) {
  if (!prodStatuses.includes(status)) throw new Error('Estado de producción inválido.');
  await prisma.productionBatch.update({ where: { id }, data: { status, position } });
  revalidatePath('/');
}
export async function saveOrder(formData: FormData) {
  const id = str(formData, 'id');
  const status = str(formData, 'status') as OrderStatus;
  if (!orderStatuses.includes(status)) throw new Error('Estado de pedido inválido.');
  const price = Number(str(formData, 'price'));
  const paymentMethod = str(formData, 'paymentMethod') as PaymentMethod | '';
  if (Number.isNaN(price) || price < 0) throw new Error('El precio debe ser un número válido.');
  if (paymentMethod && !paymentMethods.includes(paymentMethod)) throw new Error('Medio de pago inválido.');
  const data = {
    customerName: requireText(str(formData, 'customerName'), 'El nombre del cliente es obligatorio.'),
    deliveryDate: requireText(str(formData, 'deliveryDate'), 'La fecha de entrega es obligatoria.'),
    deliveryPlace: requireText(str(formData, 'deliveryPlace'), 'El lugar de entrega es obligatorio.'),
    quantity: requireText(str(formData, 'quantity'), 'La cantidad es obligatoria.'),
    price,
    status,
    isPaid: formData.get('isPaid') === 'on',
    paymentMethod: paymentMethod || null,
  };
  if (id) await prisma.order.update({ where: { id }, data }); else await prisma.order.create({ data });
  revalidatePath('/pedidos');
}
export async function deleteOrder(id: string) { await prisma.order.delete({ where: { id } }); revalidatePath('/pedidos'); }
export async function toggleOrderStatus(id: string, status: OrderStatus) { await prisma.order.update({ where: { id }, data: { status } }); revalidatePath('/pedidos'); }
