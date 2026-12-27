/** The next cohort as staff named it in site settings, or null when it has not been set. */
export function nextCohortName(settings: Record<string, string | undefined>) {
  return settings.cohort_name?.trim() || null;
}
