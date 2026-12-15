/*
  Warnings:

  - You are about to drop the column `log` on the `audit_logs` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "audit_logs" DROP COLUMN "log",
ADD COLUMN     "logs" TEXT;
