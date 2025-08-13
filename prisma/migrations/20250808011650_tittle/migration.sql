/*
  Warnings:

  - Added the required column `tittle` to the `Notification` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Notification` ADD COLUMN `tittle` TEXT NOT NULL;
