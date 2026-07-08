import { Router } from 'express';
import * as habitController from '../controllers/habit.controller';
import * as completionController from '../controllers/completion.controller';
import { validate } from '../middleware/validate';
import { z } from 'zod';

const router = Router();

const CreateHabitSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(500).optional(),
    category: z.enum(['health', 'fitness', 'reading', 'learning', 'meditation', 'productivity', 'finance', 'personal']),
    frequency: z.enum(['daily', 'weekdays', 'weekends', 'weekly', 'custom']),
    customDays: z.array(z.number().min(0).max(6)).optional(),
    reminderTime: z.string().regex(/^\d{2}:\d{2}$/),
    startDate: z.string(),
  }),
});

const UpdateHabitSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(100).optional(),
    description: z.string().max(500).optional(),
    category: z.enum(['health', 'fitness', 'reading', 'learning', 'meditation', 'productivity', 'finance', 'personal']).optional(),
    frequency: z.enum(['daily', 'weekdays', 'weekends', 'weekly', 'custom']).optional(),
    customDays: z.array(z.number().min(0).max(6)).optional(),
    reminderTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    startDate: z.string().optional(),
  }),
});

const HabitQuerySchema = z.object({
  query: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    frequency: z.string().optional(),
    sort: z.enum(['name', 'streak', 'completion', 'recent']).optional(),
  }),
});

router.get('/', validate(HabitQuerySchema), habitController.getAllHabits);
router.get('/:id', habitController.getHabitById);
router.post('/', validate(CreateHabitSchema), habitController.createHabit);
router.put('/:id', validate(UpdateHabitSchema), habitController.updateHabit);
router.delete('/:id', habitController.deleteHabit);
router.post('/:id/complete', completionController.completeHabit);
router.delete('/:id/complete', completionController.undoCompletion);

export default router;
