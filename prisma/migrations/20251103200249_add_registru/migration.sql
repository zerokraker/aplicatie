-- CreateTable
CREATE TABLE "RegistruEntry" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "data" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tip" TEXT NOT NULL,
    "categorie" TEXT NOT NULL,
    "descriere" TEXT,
    "suma" REAL NOT NULL,
    "metodaPlata" TEXT NOT NULL,
    "operator" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
