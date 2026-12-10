import { getBrazilDateContext } from '../../parsing/set-order-schedule.parsing';
import { parseTrainerStudentProfileUpdateBody } from '../../parsing/profile-body.parsing';
import { syncValidationWithValidationPlan } from '../../student-plan/sync-validation-with-validation-plan';
import type { ITrainerStudentsRepository, TrainerStudentPublic } from '../../ports/trainer-students.port';

const VALIDATION = 'ValidationException';

export class UpdateTrainerStudentUseCase {
  constructor(private readonly trainerStudents: ITrainerStudentsRepository) {}

  async execute(trainerId: string, studentId: string, body: unknown): Promise<TrainerStudentPublic> {
    const { date } = getBrazilDateContext();
    const parsed = parseTrainerStudentProfileUpdateBody(body);
    const values = syncValidationWithValidationPlan(parsed, date);
    if (Object.keys(values).length === 0) {
      const err = new Error('Informe ao menos um campo para atualizar.');
      err.name = VALIDATION;
      throw err;
    }

    await this.trainerStudents.updateStudentForTrainer(trainerId, studentId, values);
    const updated = await this.trainerStudents.findOneForTrainer(trainerId, studentId);
    if (!updated) {
      const err = new Error('Aluna não encontrada.');
      err.name = 'StudentNotFoundException';
      throw err;
    }
    return updated;
  }
}
