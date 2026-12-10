import type { StudentProfileUpdateValues } from '../ports/user-profile-updater.port';

export function syncValidationWithValidationPlan(
  values: StudentProfileUpdateValues,
  todayIso: string,
): StudentProfileUpdateValues {
  if (values.validation_plan === undefined) {
    return values;
  }

  if (values.validation_plan === null) {
    return { ...values, validation: 'nao' };
  }

  const validation = values.validation_plan >= todayIso ? 'sim' : 'nao';
  return { ...values, validation };
}