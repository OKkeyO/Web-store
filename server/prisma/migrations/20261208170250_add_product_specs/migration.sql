/*
  Warnings:

  - Added the required column `category` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rating_base` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `specs` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Product` ADD COLUMN `category` VARCHAR(50) NOT NULL,
    ADD COLUMN `rating_base` VARCHAR(100) NOT NULL,
    ADD COLUMN `specs` JSON NOT NULL;
