/*
  Warnings:

  - You are about to drop the column `authorId` on the `Notification` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `Notification` DROP FOREIGN KEY `Notification_authorId_fkey`;

-- DropIndex
DROP INDEX `Notification_authorId_fkey` ON `Notification`;

-- AlterTable
ALTER TABLE `Notification` DROP COLUMN `authorId`;

-- CreateTable
CREATE TABLE `NotificationOnUser` (
    `notificationId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `assignedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `assignedBy` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`notificationId`, `userId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `NotificationOnUser` ADD CONSTRAINT `NotificationOnUser_notificationId_fkey` FOREIGN KEY (`notificationId`) REFERENCES `Notification`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `NotificationOnUser` ADD CONSTRAINT `NotificationOnUser_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
