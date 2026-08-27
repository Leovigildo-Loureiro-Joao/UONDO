/*
  Warnings:

  - A unique constraint covering the columns `[key]` on the table `seccoes` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `key` to the `seccoes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "seccoes" ADD COLUMN     "key" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "seccoes_key_key" ON "seccoes"("key");
