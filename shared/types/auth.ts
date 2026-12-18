export type Role = 'teacher' | 'student';

export type Profile = {
  id: string;
  fullName: string | null;
  email: string | null;
  /** null, bis die Person beim ersten Login ihre Rolle wählt. */
  role: Role | null;
  createdAt: string;
  updatedAt: string;
};
