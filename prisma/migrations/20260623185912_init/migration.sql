-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "brand" TEXT,
    "description" TEXT,
    "price" REAL NOT NULL,
    "mrp" REAL,
    "stockQuantity" INTEGER NOT NULL DEFAULT 0,
    "unit" TEXT,
    "imageUrl" TEXT,
    "prescriptionRequired" BOOLEAN NOT NULL DEFAULT false,
    "expiryDate" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
