CREATE TYPE "PaymentMethod" AS ENUM ('CASH', 'TRANSFER');

ALTER TABLE "Order"
ADD COLUMN "isPaid" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "paymentMethod" "PaymentMethod";
