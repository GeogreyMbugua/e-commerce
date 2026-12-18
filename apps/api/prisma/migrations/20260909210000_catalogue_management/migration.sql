-- CreateEnum
DO $$ BEGIN
  CREATE TYPE "CustomerRole" AS ENUM ('CUSTOMER', 'ADMIN');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- AlterEnum
ALTER TYPE "ProductStatus" ADD VALUE IF NOT EXISTS 'UNAVAILABLE';
ALTER TYPE "ProductStatus" ADD VALUE IF NOT EXISTS 'SOLD';

-- AlterTable Category
ALTER TABLE "Category" ADD COLUMN IF NOT EXISTS "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable Product
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "sku" TEXT,
ADD COLUMN IF NOT EXISTS "brand" TEXT,
ADD COLUMN IF NOT EXISTS "model" TEXT,
ADD COLUMN IF NOT EXISTS "shortDescription" TEXT,
ADD COLUMN IF NOT EXISTS "isFeatured" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable Customer
ALTER TABLE "Customer" ADD COLUMN IF NOT EXISTS "role" "CustomerRole" NOT NULL DEFAULT 'CUSTOMER';

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "Product_sku_key" ON "Product"("sku");
CREATE INDEX IF NOT EXISTS "Category_isActive_name_idx" ON "Category"("isActive", "name");
CREATE INDEX IF NOT EXISTS "Product_isFeatured_status_createdAt_idx" ON "Product"("isFeatured", "status", "createdAt");
CREATE INDEX IF NOT EXISTS "Product_brand_idx" ON "Product"("brand");
CREATE INDEX IF NOT EXISTS "Customer_role_idx" ON "Customer"("role");
