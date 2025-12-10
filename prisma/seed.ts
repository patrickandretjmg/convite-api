import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Hash de senha padrão
  const defaultPassword = await bcrypt.hash('Admin123', 10);

  // Criar usuário ADMINISTRADOR
  const admin = await prisma.user.upsert({
    where: { email: 'admin@teste.com' },
    update: {},
    create: {
      email: 'admin@teste.com',
      name: 'Administrador',
      password: defaultPassword,
      role: 'ADMIN',
      isEmailVerified: true,
    },
  });

  console.log('✅ Administrador criado:', admin.email);
  console.log('   Senha: Admin123');
  console.log('   Role: ADMIN');

  // Criar usuário comum de teste
  const user = await prisma.user.upsert({
    where: { email: 'user@teste.com' },
    update: {},
    create: {
      email: 'user@teste.com',
      name: 'Usuário Teste',
      password: defaultPassword,
      role: 'USER',
      isEmailVerified: true,
    },
  });

  console.log('✅ Usuário comum criado:', user.email);
  console.log('   Senha: Admin123');
  console.log('   Role: USER');

  // Criar evento de teste
  const event = await prisma.event.upsert({
    where: { slug: 'aniversario-levi' },
    update: {},
    create: {
      name: 'Aniversário do Levi',
      description: 'Festa de aniversário de 5 anos',
      date: new Date('2025-12-15T18:00:00'),
      time: '18:00',
      location: 'Salão de Festas XYZ',
      slug: 'aniversario-levi',
      userId: user.id,
      status: 'ACTIVE',
      confirmationDeadline: new Date('2025-12-10T23:59:59'),
      idadeLimiteCriancaSemCodigo: 8, // Crianças até 8 anos não precisam de código
    },
  });

  console.log('✅ Evento criado:', event.name);
  console.log('   Idade limite para crianças sem código: 8 anos');

  // Criar convidados de teste
  const guests = [
    { name: 'João Silva', email: 'joao@teste.com', phone: '11999999999', code: 'XLR8' },
    { name: 'Maria Santos', email: 'maria@teste.com', phone: '11988888888', code: 'AB12' },
    { name: 'Pedro Costa', email: null, phone: '11977777777', code: 'CD34' },
    { name: 'Ana Paula', email: 'ana@teste.com', phone: null, code: 'EF56' },
  ];

  for (const guest of guests) {
    await prisma.guest.upsert({
      where: { code: guest.code },
      update: {},
      create: {
        ...guest,
        eventId: event.id,
        status: 'PENDING',
      },
    });
  }

  console.log('✅ Convidados criados:', guests.length);

  // Criar crianças acompanhantes de exemplo
  const children = [
    { name: 'Lucas Silva', age: 5, guestCode: 'XLR8' }, // João Silva
    { name: 'Maria Silva', age: 3, guestCode: 'XLR8' }, // João Silva
    { name: 'Pedro Santos Jr', age: 7, guestCode: 'AB12' }, // Maria Santos
  ];

  let childrenCreated = 0;
  for (const child of children) {
    const guest = await prisma.guest.findUnique({ where: { code: child.guestCode } });
    
    if (guest) {
      await prisma.childCompanion.create({
        data: {
          name: child.name,
          age: child.age,
          guestId: guest.id,
          eventId: event.id,
        },
      });
      childrenCreated++;
    }
  }

  console.log('✅ Crianças acompanhantes criadas:', childrenCreated);
  console.log('🎉 Seed concluído!');
  console.log('\n📋 Credenciais de teste:');
  console.log('\n👑 ADMINISTRADOR:');
  console.log('   E-mail: admin@teste.com');
  console.log('   Senha: Admin123');
  console.log('   Acesso: Total (todos os eventos)');
  console.log('\n👤 USUÁRIO COMUM:');
  console.log('   E-mail: user@teste.com');
  console.log('   Senha: Admin123');
  console.log('   Acesso: Apenas eventos próprios');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });