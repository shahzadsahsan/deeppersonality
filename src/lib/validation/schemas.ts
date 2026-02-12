/**
 * Zod validation schemas for the Deep Personality Assessment app
 */

import { z } from 'zod';

// Intake form schema
export const intakeSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  pronouns: z.enum(['he/him', 'she/her', 'they/them', 'other', '']).optional(),
  ageRange: z
    .enum(['18-24', '25-34', '35-44', '45-54', '55-64', '65+', ''])
    .optional(),
  assessmentMode: z
    .enum(['full_assessment', 'personality_only', 'personality_quick_5min'])
    .default('full_assessment'),
  disclaimerAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the disclaimer to continue',
  }),
});

export type IntakeFormData = z.infer<typeof intakeSchema>;

// Item response schema
export const itemResponseSchema = z.object({
  itemId: z.string().min(1),
  value: z.number().int().min(0).max(5), // 0 for "Unsure", 1-5 for Likert scale
  timestamp: z.number().int().positive(),
});

export type ItemResponseData = z.infer<typeof itemResponseSchema>;

// Save response schema
export const saveResponseSchema = z.object({
  token: z.string().min(1),
  response: itemResponseSchema,
  currentModule: z.number().int().min(0).max(1000),
  currentItemId: z.string().min(1).optional(),
});

export type SaveResponseData = z.infer<typeof saveResponseSchema>;

// Complete assessment schema
export const completeAssessmentSchema = z.object({
  token: z.string().min(1),
});

export type CompleteAssessmentData = z.infer<typeof completeAssessmentSchema>;

// Delete assessment schema
export const deleteAssessmentSchema = z.object({
  token: z.string().min(1),
  confirmation: z.literal(true),
});

export type DeleteAssessmentData = z.infer<typeof deleteAssessmentSchema>;

// Export options schema
export const exportOptionsSchema = z.object({
  token: z.string().min(1),
  format: z.enum(['pdf', 'cards', 'prompts']),
  cardType: z
    .enum([
      'work-with-me',
      'handle-stress',
      'communication-style',
      'emotional-triggers',
      'needs-when-upset',
      'strengths',
      'all',
    ])
    .optional(),
});

export type ExportOptionsData = z.infer<typeof exportOptionsSchema>;
