import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create sample habits
  const habits = [
    {
      name: 'Morning Meditation',
      description: '10 minutes of mindfulness meditation',
      category: 'meditation',
      frequency: 'daily',
      customDays: [],
      reminderTime: '07:00',
      startDate: new Date('2024-01-01'),
    },
    {
      name: 'Read for 30 minutes',
      description: 'Read non-fiction books',
      category: 'reading',
      frequency: 'weekdays',
      customDays: [],
      reminderTime: '20:00',
      startDate: new Date('2024-01-01'),
    },
    {
      name: 'Exercise',
      description: '30 minutes of physical activity',
      category: 'fitness',
      frequency: 'daily',
      customDays: [],
      reminderTime: '18:00',
      startDate: new Date('2024-01-01'),
    },
    {
      name: 'Learn Spanish',
      description: '20 minutes of language practice',
      category: 'learning',
      frequency: 'custom',
      customDays: [1, 3, 5], // Mon, Wed, Fri
      reminderTime: '19:00',
      startDate: new Date('2024-01-01'),
    },
    {
      name: 'Budget Review',
      description: 'Review weekly expenses and budget',
      category: 'finance',
      frequency: 'weekly',
      customDays: [],
      reminderTime: '10:00',
      startDate: new Date('2024-01-01'),
    },
  ];

  for (const habit of habits) {
    await prisma.habit.upsert({
      where: { id: habit.name.toLowerCase().replace(/\s+/g, '-') },
      update: {},
      create: {
        id: habit.name.toLowerCase().replace(/\s+/g, '-'),
        ...habit,
      },
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
