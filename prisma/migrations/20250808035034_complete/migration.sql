/*
  Warnings:

  - You are about to drop the column `alreadySeen` on the `Notification` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Notification` DROP COLUMN `alreadySeen`;

-- AlterTable
ALTER TABLE `NotificationOnUser` ADD COLUMN `isSeen` BOOLEAN NOT NULL DEFAULT false;
