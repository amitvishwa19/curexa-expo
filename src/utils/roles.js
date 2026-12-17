export const STAFF_ROLES = new Set([
  'ADMIN',
  'SUPERADMIN',
  'DOCTOR',
  'NURSE',
  'RECEPTIONIST',
  'PHARMACIST',
  'LAB_TECHNICIAN',
  'SERVICE',
  'HOSPITAL',
]);

export const PATIENT_ROLES = new Set(['PATIENT', 'GUEST']);

export function normalizeRole(role) {
  return String(role || '').trim().toUpperCase().replace(/[\s-]+/g, '_');
}

export function portalModeForRole(roleOrUser, roles = null) {
  const userRoles = Array.isArray(roles)
    ? roles
    : Array.isArray(roleOrUser?.roles)
      ? roleOrUser.roles
      : [];

  for (const r of userRoles) {
    const title = normalizeRole(typeof r === 'string' ? r : r?.title || r?.name);
    if (STAFF_ROLES.has(title)) return 'HOSPITAL';
  }

  const rawRole = typeof roleOrUser === 'object' && roleOrUser !== null
    ? roleOrUser.role
    : roleOrUser;
  const normalized = normalizeRole(rawRole);
  if (!normalized) return null;
  if (STAFF_ROLES.has(normalized)) return 'HOSPITAL';
  if (PATIENT_ROLES.has(normalized)) return 'PATIENT';
  return null;
}
