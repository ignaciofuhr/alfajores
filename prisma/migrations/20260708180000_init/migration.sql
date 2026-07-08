CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'DELIVERED');
CREATE TYPE "ProductionStatus" AS ENUM ('DOUGH_FREEZER', 'COOKIES_FRIDGE', 'BAKED_COOKIES', 'ALFAJORES_READY', 'BOXES_READY');

CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "deliveryDate" TEXT NOT NULL,
    "deliveryPlace" TEXT NOT NULL,
    "quantity" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ProductionBatch" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "estimatedQuantity" TEXT NOT NULL,
    "notes" TEXT,
    "status" "ProductionStatus" NOT NULL DEFAULT 'DOUGH_FREEZER',
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ProductionBatch_pkey" PRIMARY KEY ("id")
);
