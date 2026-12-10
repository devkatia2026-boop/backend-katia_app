export type TrainerProfileUpdateValues = Partial<{
  full_name: string;
  photo_perfil: string | null;
  phone: string | null;
  email: string;
  expo_push_token: string | null;
  check_winner: boolean | null;
}>;

export type StudentProfileUpdateValues = Partial<{
  full_name: string;
  photo_perfil: string | null;
  phone: string | null;
  email: string;
  birth: string | null;
  cpf: string | null;
  type_plan: string | null;
  height: number | null;
  weight: number | null;
  expo_push_token: string | null;
  check_winner: boolean | null;
  validation: string | null;
  validation_plan: string | null;
  in_revalution: boolean;
  was_exclusive: boolean;
}>;

export interface IUserProfileUpdater {
  updateTrainerProfile(id: string, values: TrainerProfileUpdateValues): Promise<void>;
  updateStudentProfile(id: string, values: StudentProfileUpdateValues): Promise<void>;
}
