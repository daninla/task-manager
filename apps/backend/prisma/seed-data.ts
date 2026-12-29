import { parseCalendarDate } from '../src/common/calendar-date.js';
import type { PrismaClient, TaskPriority, TaskStatus } from '../src/generated/prisma/client.js';

interface SeedTask {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  /** Days relative to the day the seed runs, so overdue examples stay overdue. */
  dueInDays?: number;
}

const PROJECTS: { name: string; description: string; tasks: SeedTask[] }[] = [
  {
    name: 'Website redesign',
    description: 'Refresh the marketing website with a new visual identity and faster pages.',
    tasks: [
      {
        title: 'Audit existing page content',
        description: 'List outdated pages and decide what to keep, merge or remove.',
        status: 'DONE',
        priority: 'MEDIUM',
        dueInDays: -12,
      },
      {
        title: 'Prepare homepage wireframes',
        description: 'Cover desktop, tablet and mobile breakpoints.',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueInDays: -2,
      },
      {
        title: 'Define color and typography tokens',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        dueInDays: 5,
      },
      {
        title: 'Write copy for the pricing page',
        description: 'Align plan names with the latest sales deck.',
        status: 'TODO',
        priority: 'HIGH',
        dueInDays: 12,
      },
      { title: 'Collect customer testimonials', status: 'TODO', priority: 'LOW' },
    ],
  },
  {
    name: 'Mobile app launch',
    description: 'Everything needed to ship version 1.0 to the app stores.',
    tasks: [
      {
        title: 'Fix crash on password reset',
        description: 'Reproducible on slow connections when the request times out.',
        status: 'TODO',
        priority: 'HIGH',
        dueInDays: -5,
      },
      {
        title: 'Run beta with 50 testers',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueInDays: 7,
      },
      { title: 'Create app store screenshots', status: 'TODO', priority: 'MEDIUM', dueInDays: 14 },
      { title: 'Set up crash reporting', status: 'DONE', priority: 'HIGH', dueInDays: -20 },
      {
        title: 'Draft launch announcement',
        description: 'Blog post and a short email to the waiting list.',
        status: 'TODO',
        priority: 'LOW',
      },
    ],
  },
  {
    name: 'Team onboarding',
    description: 'Make the first two weeks smooth for new teammates.',
    tasks: [
      { title: 'Document local development setup', status: 'DONE', priority: 'HIGH' },
      {
        title: 'Schedule intro sessions',
        description: 'Thirty minutes with product, design and support.',
        status: 'TODO',
        priority: 'MEDIUM',
        dueInDays: 3,
      },
      { title: 'Review access checklist', status: 'IN_PROGRESS', priority: 'LOW', dueInDays: 0 },
      { title: 'Collect feedback from recent hires', status: 'TODO', priority: 'LOW' },
    ],
  },
];

/** Fixed IDs make the seed idempotent: re-running it resets the examples, never duplicates them. */
const seedId = (project: number, task = 0) =>
  `00000000-0000-4000-8000-${String(project).padStart(6, '0')}${String(task).padStart(6, '0')}`;

export async function seedDatabase(prisma: PrismaClient, now = new Date()) {
  const dueDate = (days: number) =>
    parseCalendarDate(
      // Date.UTC over local date parts: "today" is the calendar day on this machine.
      new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + days))
        .toISOString()
        .slice(0, 10),
    );
  const createdAt = (offset: number) => new Date(Date.UTC(2026, 0, 1, 9, offset));

  const operations = PROJECTS.flatMap(({ tasks, ...project }, projectIndex) => {
    const projectId = seedId(projectIndex + 1);
    const projectData = { ...project, createdAt: createdAt(projectIndex) };
    return [
      prisma.project.upsert({
        where: { id: projectId },
        create: { id: projectId, ...projectData },
        update: projectData,
      }),
      ...tasks.map(({ dueInDays, description = null, ...task }, taskIndex) => {
        const id = seedId(projectIndex + 1, taskIndex + 1);
        const data = {
          ...task,
          description,
          projectId,
          dueDate: dueInDays === undefined ? null : dueDate(dueInDays),
          // Lists are sorted newest first; keep the order written above.
          createdAt: createdAt(tasks.length - taskIndex),
        };
        return prisma.task.upsert({ where: { id }, create: { id, ...data }, update: data });
      }),
    ];
  });

  await prisma.$transaction(operations);
  return {
    projects: PROJECTS.length,
    tasks: PROJECTS.reduce((total, project) => total + project.tasks.length, 0),
  };
}
