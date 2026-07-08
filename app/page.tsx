import ProductionBoard from '@/app/components/ProductionBoard';
import { prisma } from '@/lib/prisma';
export default async function Page(){ const batches=await prisma.productionBatch.findMany({orderBy:[{status:'asc'},{position:'asc'}]}); return <ProductionBoard initial={batches.map(b=>({...b,createdAt:b.createdAt.toISOString()}))}/>; }
