import { useState } from 'react';
import { Image, Text, View } from 'react-native';

export function getDoctorAvatar(apt, doctors = []) {
  if (!apt) return null;
  if (apt.doctorAvatar) return apt.doctorAvatar;
  if (apt.doctor?.avatar) return apt.doctor.avatar;
  if (apt.avatar) return apt.avatar;
  const matched = doctors.find((d) => d.id && d.id === apt.doctorId);
  return matched?.avatar || matched?.profile?.avatar || null;
}

export function getPatientAvatar(apt, patients = []) {
  if (!apt) return null;
  if (apt.patientAvatar) return apt.patientAvatar;
  if (apt.patient?.avatar) return apt.patient.avatar;
  const matched = patients.find((p) => p.id && p.id === apt.patientId);
  return matched?.avatar || matched?.profile?.avatar || null;
}

export function getInitials(name = '', fallback = 'OP') {
  const initials = String(name)
    .replace(/^dr\.?\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return initials || fallback;
}

export default function AppointmentAvatar({
  uri,
  name,
  fallback,
  sizeClass = 'h-9 w-9 rounded-[14px]',
  containerClass = 'bg-sky-500/15',
  textClass = 'text-[11px] font-bold text-sky-700',
}) {
  const [failed, setFailed] = useState(false);

  if (uri && !failed) {
    return (
      <Image
        source={{ uri }}
        onError={() => setFailed(true)}
        className={`${sizeClass} ${containerClass}`}
      />
    );
  }

  return (
    <View className={`${sizeClass} items-center justify-center ${containerClass}`}>
      <Text className={textClass}>{getInitials(name, fallback)}</Text>
    </View>
  );
}
