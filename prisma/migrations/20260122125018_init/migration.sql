-- CreateTable
CREATE TABLE "Assessment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "token" TEXT NOT NULL,
    "name" TEXT,
    "pronouns" TEXT,
    "ageRange" TEXT,
    "responses" TEXT NOT NULL DEFAULT '[]',
    "scores" TEXT,
    "validityFlags" TEXT,
    "status" TEXT NOT NULL DEFAULT 'in_progress',
    "currentModule" INTEGER DEFAULT 0,
    "reportGenerated" BOOLEAN NOT NULL DEFAULT false,
    "reportData" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "completedAt" DATETIME
);

-- CreateIndex
CREATE UNIQUE INDEX "Assessment_token_key" ON "Assessment"("token");

-- CreateIndex
CREATE INDEX "Assessment_token_idx" ON "Assessment"("token");

-- CreateIndex
CREATE INDEX "Assessment_expiresAt_idx" ON "Assessment"("expiresAt");
