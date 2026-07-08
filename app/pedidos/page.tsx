import OrdersManager from '@/app/components/OrdersManager';
import { prisma } from '@/lib/prisma';
export default async function Pedidos(){ const orders=await prisma.order.findMany({orderBy:{createdAt:'desc'}}); return <OrdersManager orders={orders.map(o=>({...o,price:o.price.toString()}))}/>; }
