import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function checkDatabaseConnection () {
    try{
        await prisma.$queryRaw `SELECT 1`;
        console.log('Database is connected');
    }
    catch(error){
        console.error('Database failed to connect');
    }
    finally{
        await prisma.$disconnect();
    }
    }
checkDatabaseConnection();


