/*
  Warnings:

  - A unique constraint covering the columns `[sentToken]` on the table `Bill` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Bill_sentToken_key` ON `Bill`(`sentToken`);
