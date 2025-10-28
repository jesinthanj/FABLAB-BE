-- CreateTable
CREATE TABLE "users" (
    "uid" VARCHAR(255) NOT NULL,
    "collegeName" VARCHAR(100),
    "companyAddress" VARCHAR(255),
    "companyName" VARCHAR(100),
    "companyWebsite" VARCHAR(50),
    "contact" VARCHAR(15),
    "department" VARCHAR(80),
    "designation" VARCHAR(50),
    "email" VARCHAR(100) NOT NULL,
    "isInternal" BOOLEAN DEFAULT false,
    "name" VARCHAR(50),
    "registerNumber" VARCHAR(20),
    "resetPassword" VARCHAR(150),
    "password" VARCHAR(255) NOT NULL,
    "isAdmin" BOOLEAN DEFAULT false,
    "passwordOtp" VARCHAR(4),
    "batch" VARCHAR(15),

    CONSTRAINT "users_pkey" PRIMARY KEY ("uid")
);

-- CreateTable
CREATE TABLE "booking" (
    "bookingId" SERIAL NOT NULL,
    "slotId" INTEGER NOT NULL,
    "uid" VARCHAR(255) NOT NULL,

    CONSTRAINT "booking_pkey" PRIMARY KEY ("bookingId")
);

-- CreateTable
CREATE TABLE "sections" (
    "sectionId" SERIAL NOT NULL,
    "sectionName" VARCHAR(100) NOT NULL,
    "price" INTEGER NOT NULL,
    "imageUrl" VARCHAR(255),
    "openingTime" TIMESTAMPTZ(6),
    "closingTime" TIMESTAMPTZ(6),
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "quantity" INTEGER,

    CONSTRAINT "sections_pkey" PRIMARY KEY ("sectionId")
);

-- CreateTable
CREATE TABLE "slots" (
    "slotId" SERIAL NOT NULL,
    "date" VARCHAR(12) NOT NULL,
    "fromTime" TIMESTAMPTZ(6) NOT NULL,
    "toTime" TIMESTAMPTZ(6) NOT NULL,
    "isBooked" BOOLEAN NOT NULL DEFAULT false,
    "sectionId" INTEGER NOT NULL,

    CONSTRAINT "slots_pkey" PRIMARY KEY ("slotId")
);

-- AddForeignKey
ALTER TABLE "booking" ADD CONSTRAINT "FK_slotId" FOREIGN KEY ("slotId") REFERENCES "slots"("slotId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "booking" ADD CONSTRAINT "FK_uid" FOREIGN KEY ("uid") REFERENCES "users"("uid") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "slots" ADD CONSTRAINT "FK_sectionId" FOREIGN KEY ("sectionId") REFERENCES "sections"("sectionId") ON DELETE NO ACTION ON UPDATE NO ACTION;
