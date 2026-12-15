-- CreateTable
CREATE TABLE "temporary_transactions" (
    "id" VARCHAR(24) NOT NULL DEFAULT nanoid(),
    "type" "TransactionType" NOT NULL,
    "semester" INTEGER,
    "shift" "Shift",
    "amount" INTEGER NOT NULL DEFAULT 0,
    "discount" INTEGER NOT NULL DEFAULT 0,
    "paymentStatus" "PaymentStatus" DEFAULT 'UNPAID',
    "course" TEXT,
    "student" TEXT,
    "rollNo" TEXT,
    "studentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "temporary_transactions_pkey" PRIMARY KEY ("id")
);
