-- AlterTable
ALTER TABLE "events" ADD COLUMN "idadeLimiteCriancaSemCodigo" INTEGER;

-- CreateTable
CREATE TABLE "child_companions" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "guestId" TEXT,
    "eventId" TEXT NOT NULL,
    "confirmedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "checkedInAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "child_companions_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "child_companions" ADD CONSTRAINT "child_companions_guestId_fkey" FOREIGN KEY ("guestId") REFERENCES "guests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_companions" ADD CONSTRAINT "child_companions_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE;
