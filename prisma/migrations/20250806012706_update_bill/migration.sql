/*
  Warnings:

  - Added the required column `hotell` to the `Bill` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Bill` ADD COLUMN `hotell` VARCHAR(191) NOT NULL,
    MODIFY `isPay` BOOLEAN NOT NULL DEFAULT false;
