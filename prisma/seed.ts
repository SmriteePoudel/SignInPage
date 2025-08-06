import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'test@example.com';
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    await prisma.user.create({
      data: {
        name: 'Test User',
        email,
        password: hashedPassword,
        status: 'active',
      },
    });
    console.log('User created');
  } else {
    console.log('User already exists');
  }
}

main()
  .catch((e) => {
    console.error('Error creating user:', e);
  })
  .finally(() => {
    prisma.$disconnect();
  });