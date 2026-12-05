-- AlterTable
ALTER TABLE "Book" ADD COLUMN     "totalCopies" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "password" TEXT;
