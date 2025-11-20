import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  fullName: z.string(),
  email: z.string().email(),
  avatarUrl: z.string().optional(),
});

export const questionnaireResponseSchema = z.object({
  id: z.string(),
  userId: z.string(),
  age: z.number(),
  gender: z.string(),
  responses: z.record(z.string(), z.number()),
  score: z.number().optional(),
  completedAt: z.string(),
});

export const chapterSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  thumbnailUrl: z.string().optional(),
  duration: z.string(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  progress: z.number().min(0).max(100),
  isCompleted: z.boolean(),
});

export const quizSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  thumbnailUrl: z.string().optional(),
  questionCount: z.number(),
  duration: z.string(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  score: z.number().min(0).max(100).optional(),
  isCompleted: z.boolean(),
});

export type User = z.infer<typeof userSchema>;
export type QuestionnaireResponse = z.infer<typeof questionnaireResponseSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
export type Quiz = z.infer<typeof quizSchema>;
