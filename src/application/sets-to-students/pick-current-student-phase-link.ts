import type { SetToStudentByStudentListItem } from '../ports/sets-to-students.port';

export function pickCurrentStudentPhaseLink(
  links: readonly SetToStudentByStudentListItem[],
  todayIso: string,
): SetToStudentByStudentListItem | null {
  for (const link of links) {
    if (link.status !== true) {
      continue;
    }

    const validity = link.validity?.trim();

    if (validity && validity < todayIso) {
      continue;
    }

    return link;
  }

  return null;
}