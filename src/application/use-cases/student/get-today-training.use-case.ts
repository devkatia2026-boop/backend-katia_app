import {
  getBrazilDateContext,
  parseSetOrder,
  resolveTodayTrainingFromOrder,
} from '../../parsing/set-order-schedule.parsing';
import { pickCurrentStudentPhaseLink } from '../../sets-to-students/pick-current-student-phase-link';
import type { ISetsToStudentsRepository, SetToStudentSetNested } from '../../ports/sets-to-students.port';
import type { ITrainingsRepository, TrainingDTO } from '../../ports/trainings.port';

const NOT_FOUND = 'NotFoundException';
const VALIDATION = 'ValidationException';

export type TodayTrainingFreeChoiceItem = {
  kind: 'free_choice';
  message: string;
  set_to_student_id: number;
  student_id: string;
  sets_id: number;
  validity: string | null;
  status: boolean | null;
  created_at: Date;
  set: SetToStudentSetNested;
};

export type TodayTrainingScheduledItem = {
  kind: 'training';
  training_id: number;
  order_index: number;
  set_to_student_id: number;
  student_id: string;
  sets_id: number;
  validity: string | null;
  status: boolean | null;
  created_at: Date;
  set: SetToStudentSetNested;
  training: TrainingDTO;
};

export type TodayTrainingItem = TodayTrainingFreeChoiceItem | TodayTrainingScheduledItem;

export type GetTodayTrainingResult = {
  date: string;
  day_of_week: number;
  items: TodayTrainingItem[];
};

export class GetTodayTrainingUseCase {
  constructor(
    private readonly setsToStudents: ISetsToStudentsRepository,
    private readonly trainings: ITrainingsRepository
  ) {}

  async execute(studentId: string): Promise<GetTodayTrainingResult> {
    const { date, dayOfWeek } = getBrazilDateContext();
    const links = await this.setsToStudents.listActiveSetsByStudent(studentId);
    const link = pickCurrentStudentPhaseLink(links, date);

    if (!link) {
      const err = new Error('Nenhum set ativo vinculado.');
      err.name = NOT_FOUND;
      throw err;
    }

    const orderIds = parseSetOrder(link.set?.order ?? null);

    if (orderIds.length === 0) {
      const err = new Error(`Set ${link.sets_id} não possui ordem de treinos válida.`);
      err.name = VALIDATION;
      throw err;
    }

    const schedule = resolveTodayTrainingFromOrder(orderIds, dayOfWeek);

    if (!schedule) {
      const err = new Error(`Set ${link.sets_id} não possui ordem de treinos válida.`);
      err.name = VALIDATION;
      throw err;
    }

    const set = link.set;

    if (!set) {
      const err = new Error(`Set ${link.sets_id} não encontrado.`);
      err.name = NOT_FOUND;
      throw err;
    }

    const base = {
      set_to_student_id: link.id,
      student_id: link.student_id,
      sets_id: link.sets_id,
      validity: link.validity,
      status: link.status,
      created_at: link.created_at,
      set,
    };

    if (schedule.kind === 'free_choice') {
      return {
        date,
        day_of_week: dayOfWeek,
        items: [
          {
            kind: 'free_choice',
            message: schedule.message,
            ...base,
          },
        ],
      };
    }

    const trainingRows = await this.trainings.findByIds([schedule.trainingId]);
    const training = trainingRows[0];

    if (!training) {
      const err = new Error(`Treino ${schedule.trainingId} não encontrado.`);
      err.name = NOT_FOUND;
      throw err;
    }

    return {
      date,
      day_of_week: dayOfWeek,
      items: [
        {
          kind: 'training',
          training_id: schedule.trainingId,
          order_index: schedule.orderIndex,
          training,
          ...base,
        },
      ],
    };
  }
}