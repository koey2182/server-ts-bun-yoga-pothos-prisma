-- CreateTable
CREATE TABLE "todo_lists" (
    "id" VARCHAR(32) NOT NULL,
    "name" VARCHAR(1000) NOT NULL,
    "created_at" TIMESTAMPTZ(0) NOT NULL,
    "is_complated" BOOLEAN NOT NULL,

    CONSTRAINT "todo_lists_pkey" PRIMARY KEY ("id")
);
