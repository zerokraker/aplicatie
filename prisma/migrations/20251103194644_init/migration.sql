-- CreateTable
CREATE TABLE "Task" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titlu" TEXT NOT NULL,
    "descriere" TEXT,
    "prioritate" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "asignatLa" TEXT,
    "dataCreare" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dataLimita" DATETIME,
    "createdBy" TEXT,
    "necesitaPoza" BOOLEAN NOT NULL DEFAULT false,
    "pozaFinalizare" TEXT
);
