-- The mess prefect can close the app for everyone below them. Defaults to open,
-- so existing rows (and a missing row) keep behaving exactly as before.
-- AlterTable
ALTER TABLE "mess_config" ADD COLUMN     "mess_closed" BOOLEAN NOT NULL DEFAULT false;
