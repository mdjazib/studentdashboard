import type { User, Chapter, Quiz } from "@shared/schema";

export const mockUser: User = {
  id: "1",
  username: "student123",
  fullName: "Sarah Ahmed",
  email: "sarah.ahmed@example.com",
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
};

export const mockChapters: Chapter[] = [
  {
    id: "ch1",
    title: "Functions and Limits",
    description: "Introduction to mathematical functions, their properties, and the concept of limits",
    duration: "45 mins",
    difficulty: "beginner",
    progress: 75,
    isCompleted: false,
  },
  {
    id: "ch2",
    title: "Derivatives and Applications",
    description: "Understanding derivatives, differentiation rules, and real-world applications",
    duration: "60 mins",
    difficulty: "intermediate",
    progress: 45,
    isCompleted: false,
  },
  {
    id: "ch3",
    title: "Integration Techniques",
    description: "Methods of integration including substitution, by parts, and partial fractions",
    duration: "55 mins",
    difficulty: "intermediate",
    progress: 100,
    isCompleted: true,
  },
  {
    id: "ch4",
    title: "Matrices and Determinants",
    description: "Operations on matrices, finding determinants, and solving linear equations",
    duration: "50 mins",
    difficulty: "beginner",
    progress: 30,
    isCompleted: false,
  },
  {
    id: "ch5",
    title: "Differential Equations",
    description: "Introduction to ordinary differential equations and solution methods",
    duration: "70 mins",
    difficulty: "advanced",
    progress: 0,
    isCompleted: false,
  },
  {
    id: "ch6",
    title: "Vector Analysis",
    description: "Vectors in 3D space, dot and cross products, and applications",
    duration: "65 mins",
    difficulty: "intermediate",
    progress: 15,
    isCompleted: false,
  },
];

export const mockQuizzes: Quiz[] = [
  {
    id: "q1",
    title: "Functions Fundamentals",
    description: "Test your understanding of function basics and limits",
    questionCount: 15,
    duration: "20 mins",
    difficulty: "easy",
    score: 85,
    isCompleted: true,
  },
  {
    id: "q2",
    title: "Derivatives Challenge",
    description: "Advanced problems on differentiation techniques",
    questionCount: 20,
    duration: "30 mins",
    difficulty: "medium",
    score: 72,
    isCompleted: true,
  },
  {
    id: "q3",
    title: "Integration Mastery",
    description: "Comprehensive quiz on all integration methods",
    questionCount: 25,
    duration: "35 mins",
    difficulty: "hard",
    isCompleted: false,
  },
  {
    id: "q4",
    title: "Matrix Operations Quiz",
    description: "Practice matrix multiplication, inverse, and determinants",
    questionCount: 18,
    duration: "25 mins",
    difficulty: "medium",
    isCompleted: false,
  },
  {
    id: "q5",
    title: "Quick Limits Assessment",
    description: "Fast-paced quiz covering limit concepts",
    questionCount: 10,
    duration: "15 mins",
    difficulty: "easy",
    score: 90,
    isCompleted: true,
  },
  {
    id: "q6",
    title: "Differential Equations Final",
    description: "Comprehensive test on solving various types of differential equations",
    questionCount: 30,
    duration: "45 mins",
    difficulty: "hard",
    isCompleted: false,
  },
];

export const questionnaireQuestions = [
  { id: "Q3A", text: "I couldn't seem to experience any positive feeling at all." },
  { id: "Q5A", text: "I found it difficult to work up the initiative to do things." },
  { id: "Q10A", text: "I felt that I had nothing to look forward to." },
  { id: "Q13A", text: "I felt sad and depressed." },
  { id: "Q16A", text: "I felt that I had lost interest in just about everything." },
  { id: "Q17A", text: "I felt I wasn't worth much as a person." },
  { id: "Q21A", text: "I felt that life was meaningless." },
  { id: "Q24A", text: "I couldn't seem to get any enjoyment out of the things I did." },
  { id: "Q26A", text: "I felt down-hearted and blue." },
  { id: "Q31A", text: "I was unable to become enthusiastic about anything." },
  { id: "Q34A", text: "I felt I was pretty worthless." },
  { id: "Q37A", text: "I could see nothing in the future to be hopeful about." },
  { id: "Q38A", text: "I felt that life wasn't worthwhile." },
  { id: "Q42A", text: "I found it difficult to work up the initiative to do things." },
  { id: "Q2A", text: "I was aware of dryness of my mouth." },
  { id: "Q4A", text: "I experienced breathing difficulty." },
  { id: "Q7A", text: "I had a feeling of shakiness (e.g., legs going to give way)." },
  { id: "Q9A", text: "I found myself in situations that made me so anxious I was most relieved when they ended." },
  { id: "Q15A", text: "I had a feeling of faintness." },
  { id: "Q19A", text: "I perspired noticeably (e.g., hands sweaty)." },
  { id: "Q20A", text: "I felt scared without any good reason." },
  { id: "Q23A", text: "I had difficulty in swallowing." },
  { id: "Q25A", text: "I was aware of the action of my heart in the absence of physical exertion." },
  { id: "Q28A", text: "I felt I was close to panic." },
  { id: "Q30A", text: "I feared that I would be 'thrown' by some trivial but unfamiliar task." },
  { id: "Q36A", text: "I felt terrified." },
  { id: "Q40A", text: "I was worried about situations in which I might panic." },
  { id: "Q41A", text: "I experienced trembling (e.g., in the hands)." },
];

export const getAuthState = (): { isAuthenticated: boolean; user: User | null } => {
  const stored = localStorage.getItem('auth');
  if (!stored) return { isAuthenticated: false, user: null };
  
  try {
    const data = JSON.parse(stored);
    return { isAuthenticated: true, user: data.user };
  } catch {
    return { isAuthenticated: false, user: null };
  }
};

export const setAuthState = (user: User) => {
  localStorage.setItem('auth', JSON.stringify({ user }));
};

export const clearAuthState = () => {
  localStorage.removeItem('auth');
};
