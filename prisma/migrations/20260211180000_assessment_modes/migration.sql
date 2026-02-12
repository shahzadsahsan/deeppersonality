-- Add assessment modes and precise resume cursor
ALTER TABLE "Assessment" ADD COLUMN "currentItemId" TEXT;
ALTER TABLE "Assessment" ADD COLUMN "assessmentMode" TEXT NOT NULL DEFAULT 'full_assessment';
ALTER TABLE "Assessment" ADD COLUMN "assessmentPackVersion" TEXT NOT NULL DEFAULT 'v1';
