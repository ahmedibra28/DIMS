-- Widen primary and join-table keys so old IDs and their references stay valid.
BEGIN;

ALTER TABLE "users"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "roles"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "permissions"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "client_permissions"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "schools"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "sponsors"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "locations"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "courses"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "subjects"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "students"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "instructors"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "notices"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "assign_courses"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "assign_subjects"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "lesson_plans"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "resources"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "examinations"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "suggestions"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "attendances"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "transactions"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "temporary_transactions"
    ALTER COLUMN "id" TYPE TEXT,
    ALTER COLUMN "id" SET DEFAULT (gen_random_uuid())::text;

ALTER TABLE "_ClientPermissionToRole"
    ALTER COLUMN "A" TYPE TEXT,
    ALTER COLUMN "B" TYPE TEXT;
ALTER TABLE "_ClientPermissionToRole" ADD CONSTRAINT "_ClientPermissionToRole_AB_pkey"
    PRIMARY KEY USING INDEX "_ClientPermissionToRole_AB_unique";

ALTER TABLE "_NoticeToRole"
    ALTER COLUMN "A" TYPE TEXT,
    ALTER COLUMN "B" TYPE TEXT;
ALTER TABLE "_NoticeToRole" ADD CONSTRAINT "_NoticeToRole_AB_pkey"
    PRIMARY KEY USING INDEX "_NoticeToRole_AB_unique";

ALTER TABLE "_PermissionToRole"
    ALTER COLUMN "A" TYPE TEXT,
    ALTER COLUMN "B" TYPE TEXT;
ALTER TABLE "_PermissionToRole" ADD CONSTRAINT "_PermissionToRole_AB_pkey"
    PRIMARY KEY USING INDEX "_PermissionToRole_AB_unique";

DROP FUNCTION IF EXISTS nanoid(integer);

COMMIT;
