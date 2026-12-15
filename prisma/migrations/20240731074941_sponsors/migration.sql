-- AlterTable
ALTER TABLE "assign_courses" ADD COLUMN     "sponsorId" TEXT;

-- CreateTable
CREATE TABLE "sponsors" (
    "id" VARCHAR(24) NOT NULL DEFAULT nanoid(),
    "name" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,

    CONSTRAINT "sponsors_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "sponsors" ADD CONSTRAINT "sponsors_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assign_courses" ADD CONSTRAINT "assign_courses_sponsorId_fkey" FOREIGN KEY ("sponsorId") REFERENCES "sponsors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
