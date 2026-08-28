/*
  Warnings:

  - You are about to drop the column `logs` on the `audit_logs` table. All the data in the column will be lost.
  - Added the required column `state` to the `audit_logs` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "audit_logs" DROP COLUMN "logs",
ADD COLUMN     "log" TEXT,
ADD COLUMN     "state" TEXT NOT NULL;
