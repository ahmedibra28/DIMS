/*
  Warnings:

  - You are about to drop the column `discount` on the `temporary_transactions` table. All the data in the column will be lost.
  - You are about to drop the column `studentId` on the `temporary_transactions` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `temporary_transactions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "temporary_transactions" DROP COLUMN "discount",
DROP COLUMN "studentId",
DROP COLUMN "type";
