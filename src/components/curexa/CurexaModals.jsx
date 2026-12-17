import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '~/theme/AppTheme';

/**
 * 1. 360° Patient Detail & EMR Modal
 */
export function PatientDetailModal({ patient, visible, onClose }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('vitals');

  if (!patient) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/70">
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 28) + 24,
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          {/* Header */}
          <View className="mb-2.5 flex-row items-center justify-between border-b border-gray-200/15 pb-2.5">
            <View className="flex-row items-center gap-2.5">
              <View className="h-9 w-9 items-center justify-center rounded-[14px] bg-emerald-500/15">
                <Ionicons name="person-outline" size={18} color="#059669" />
              </View>
              <View>
                <View className="flex-row items-center gap-1.5">
                  <Text className={`text-[15px] font-bold ${palette.text}`}>
                    {patient.displayName || patient.name}
                  </Text>
                  <View className="rounded-full bg-emerald-500/20 px-1.5 py-0.5">
                    <Text className="text-[9px] font-bold text-emerald-700">
                      {patient.bloodGroup || 'O+'}
                    </Text>
                  </View>
                </View>
                <Text className={`text-[11px] ${palette.textMuted}`}>
                  {patient.gender || 'Female'} • {patient.age || 38} yrs • {patient.sku || `ID: ${patient.id}`}
                </Text>
              </View>
            </View>
            <Pressable onPress={onClose} className={`rounded-full p-1.5 ${palette.surfaceAlt}`}>
              <Ionicons name="close" size={18} color={palette.textMutedColor} />
            </Pressable>
          </View>

          {/* Quick Action Contact Bar */}
          <View className="mb-2.5 flex-row gap-2">
            <Pressable className="flex-1 flex-row items-center justify-center gap-1.5 rounded-[12px] bg-emerald-600 py-2">
              <Ionicons name="call-outline" size={14} color="#ffffff" />
              <Text className="text-[11px] font-bold text-white">Call Patient</Text>
            </Pressable>
            <Pressable className="flex-1 flex-row items-center justify-center gap-1.5 rounded-[12px] bg-sky-600 py-2">
              <Ionicons name="logo-whatsapp" size={14} color="#ffffff" />
              <Text className="text-[11px] font-bold text-white">WhatsApp</Text>
            </Pressable>
            <Pressable className={`flex-row items-center justify-center rounded-[12px] px-3 py-2 ${palette.surfaceAlt}`}>
              <Ionicons name="document-text-outline" size={14} color={palette.textColor} />
            </Pressable>
          </View>

          {/* Tab Selector */}
          <View className="mb-2.5 flex-row gap-1 rounded-[12px] bg-gray-500/10 p-1">
            {[
              { key: 'vitals', label: 'Vitals' },
              { key: 'history', label: 'History' },
              { key: 'allergies', label: 'Allergies' },
              { key: 'rx', label: 'Rx & Labs' },
            ].map((t) => (
              <Pressable
                key={t.key}
                onPress={() => setActiveTab(t.key)}
                className={`flex-1 items-center rounded-[10px] py-1.5 ${
                  activeTab === t.key ? 'bg-emerald-600' : 'transparent'
                }`}
              >
                <Text
                  className={`text-[11px] font-semibold ${
                    activeTab === t.key ? 'text-white' : palette.textMuted
                  }`}
                >
                  {t.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Content Area */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            {activeTab === 'vitals' && (
              <View className="gap-2">
                <View className="flex-row gap-2">
                  <View className={`flex-1 rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="heart" size={13} color="#ef4444" />
                      <Text className={`text-[10px] ${palette.textMuted}`}>Heart Rate</Text>
                    </View>
                    <Text className={`mt-0.5 text-[16px] font-bold ${palette.text}`}>
                      {patient.vitals?.heartRate || '76'} <Text className="text-[10px] font-normal">bpm</Text>
                    </Text>
                  </View>
                  <View className={`flex-1 rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="speedometer-outline" size={13} color="#3b82f6" />
                      <Text className={`text-[10px] ${palette.textMuted}`}>Blood Pressure</Text>
                    </View>
                    <Text className={`mt-0.5 text-[16px] font-bold ${palette.text}`}>
                      {patient.vitals?.bp || '128/84'} <Text className="text-[10px] font-normal">mmHg</Text>
                    </Text>
                  </View>
                </View>

                <View className="flex-row gap-2">
                  <View className={`flex-1 rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="thermometer-outline" size={13} color="#f59e0b" />
                      <Text className={`text-[10px] ${palette.textMuted}`}>Temperature</Text>
                    </View>
                    <Text className={`mt-0.5 text-[16px] font-bold ${palette.text}`}>
                      {patient.vitals?.temperature || '98.6 °F'}
                    </Text>
                  </View>
                  <View className={`flex-1 rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                    <View className="flex-row items-center gap-1">
                      <Ionicons name="water-outline" size={13} color="#06b6d4" />
                      <Text className={`text-[10px] ${palette.textMuted}`}>Oxygen (SpO2)</Text>
                    </View>
                    <Text className={`mt-0.5 text-[16px] font-bold ${palette.text}`}>
                      {patient.vitals?.spo2 || '98%'}
                    </Text>
                  </View>
                </View>

                <View className={`rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                  <Text className={`text-[10px] uppercase font-bold text-emerald-600`}>Clinical Status</Text>
                  <Text className={`mt-1 text-[12px] font-medium ${palette.text}`}>
                    {patient.condition || 'Under post-op monitoring. Vitals stable.'}
                  </Text>
                  <Text className={`mt-0.5 text-[10px] ${palette.textMuted}`}>
                    Assigned Ward: {patient.ward || 'Cardiology 3B'} • Bed: {patient.bed || 'Bed 302'}
                  </Text>
                </View>
              </View>
            )}

            {activeTab === 'history' && (
              <View className="gap-2">
                <View className={`rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                  <Text className={`text-[10px] uppercase font-bold text-sky-600`}>Chronic Conditions</Text>
                  <View className="mt-1.5 flex-row flex-wrap gap-1.5">
                    {(patient.chronicConditions || ['Hypertension', 'Type 2 Diabetes']).map((c, i) => (
                      <View key={i} className="rounded-[8px] bg-sky-500/15 px-2 py-0.5">
                        <Text className="text-[11px] font-medium text-sky-600">{c}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View className={`rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                  <Text className={`text-[10px] uppercase font-bold text-purple-600`}>Insurance & TPA</Text>
                  <Text className={`mt-1 text-[12px] font-semibold ${palette.text}`}>
                    {patient.insurance?.provider || 'Star Health Insurance (TPA: MediAssist)'}
                  </Text>
                  <Text className={`text-[11px] ${palette.textMuted}`}>
                    Policy #{patient.insurance?.policyNumber || 'SHI-9923841'} (Coverage: {patient.insurance?.coverage || '85%'})
                  </Text>
                </View>
              </View>
            )}

            {activeTab === 'allergies' && (
              <View className="gap-2">
                <View className={`rounded-[14px] p-2.5 border border-red-500/30 bg-red-500/10`}>
                  <View className="flex-row items-center gap-1.5">
                    <Ionicons name="warning-outline" size={14} color="#ef4444" />
                    <Text className="text-[11px] font-bold text-red-600">Documented Drug Allergies</Text>
                  </View>
                  <View className="mt-1.5 flex-row flex-wrap gap-1.5">
                    {(patient.allergies || ['Penicillin', 'Sulfa Drugs']).map((a, i) => (
                      <View key={i} className="rounded-[8px] bg-red-500/20 px-2 py-0.5">
                        <Text className="text-[11px] font-bold text-red-600">{a}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            )}

            {activeTab === 'rx' && (
              <View className="gap-2">
                <View className={`rounded-[14px] p-2.5 ${palette.surfaceInset}`}>
                  <Text className={`text-[11px] font-bold ${palette.text}`}>Active Medications</Text>
                  <View className="mt-1.5 gap-1.5">
                    <View className="flex-row items-center justify-between border-b border-gray-200/10 pb-1">
                      <Text className={`text-[11px] font-medium ${palette.text}`}>Atorvastatin 20mg</Text>
                      <Text className="text-[10px] font-bold text-emerald-600">1 - 0 - 1 (After Food)</Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                      <Text className={`text-[11px] font-medium ${palette.text}`}>Metformin 500mg ER</Text>
                      <Text className="text-[10px] font-bold text-emerald-600">0 - 1 - 0 (Morning)</Text>
                    </View>
                  </View>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Close CTA */}
          <Pressable
            onPress={onClose}
            className="rounded-[14px] bg-emerald-600 py-3 items-center shadow-sm"
          >
            <Text className="text-[13px] font-bold text-white">Close Details</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

/**
 * 2. Add New Patient Modal
 */
export function AddPatientModal({ visible, onClose, onSave }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Female');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [condition, setCondition] = useState('');

  const handleSave = () => {
    if (!fullName || !phone) return;
    const newP = {
      id: `p-${Date.now()}`,
      sku: `PAT-2026-${Math.floor(100 + Math.random() * 900)}`,
      displayName: fullName,
      phone,
      gender,
      age: parseInt(age) || 30,
      bloodGroup,
      condition: condition || 'Routine Checkup',
      status: 'Outpatient',
      ward: 'None',
      bed: 'N/A',
      vitals: { bp: '120/80', heartRate: '74 bpm', temperature: '98.6 °F', spo2: '99%' },
    };
    onSave && onSave(newP);
    onClose();
    setFullName('');
    setPhone('');
    setAge('');
    setCondition('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-end bg-black/70"
      >
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 28) + 24,
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          <View className="mb-2.5 flex-row items-center justify-between border-b border-gray-200/15 pb-2">
            <Text className={`text-[15px] font-bold ${palette.text}`}>Register New Patient</Text>
            <Pressable onPress={onClose} className={`rounded-full p-1 ${palette.surfaceAlt}`}>
              <Ionicons name="close" size={18} color={palette.textMutedColor} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            <View className="gap-2">
              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Full Name *</Text>
                <TextInput
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="e.g. Deepika Joshi"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              <View className="flex-row gap-2">
                <View className="flex-1">
                  <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Phone Number *</Text>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    placeholder="+91 98765 43210"
                    placeholderTextColor={palette.textMutedColor}
                    className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                  />
                </View>
                <View className="w-24">
                  <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Age</Text>
                  <TextInput
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                    placeholder="35"
                    placeholderTextColor={palette.textMutedColor}
                    className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                  />
                </View>
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Gender</Text>
                <View className="flex-row gap-1.5">
                  {['Female', 'Male', 'Other'].map((g) => (
                    <Pressable
                      key={g}
                      onPress={() => setGender(g)}
                      className={`flex-1 items-center rounded-[10px] py-1.5 ${
                        gender === g ? 'bg-emerald-600' : palette.surfaceInset
                      }`}
                    >
                      <Text className={`text-[11px] font-semibold ${gender === g ? 'text-white' : palette.text}`}>
                        {g}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Blood Group</Text>
                <View className="flex-row flex-wrap gap-1.5">
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+'].map((bg) => (
                    <Pressable
                      key={bg}
                      onPress={() => setBloodGroup(bg)}
                      className={`rounded-[8px] px-2.5 py-1 ${
                        bloodGroup === bg ? 'bg-emerald-600' : palette.surfaceInset
                      }`}
                    >
                      <Text className={`text-[10px] font-bold ${bloodGroup === bg ? 'text-white' : palette.text}`}>
                        {bg}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Chief Complaint / Symptoms</Text>
                <TextInput
                  value={condition}
                  onChangeText={setCondition}
                  placeholder="e.g. Chest discomfort, high blood pressure"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>
            </View>
          </ScrollView>

          <View className="flex-row gap-2 pt-2 border-t border-gray-200/15">
            <Pressable onPress={onClose} className="flex-1 rounded-[12px] bg-gray-500/15 py-3 items-center">
              <Text className={`text-[12px] font-bold ${palette.text}`}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSave} className="flex-1 rounded-[12px] bg-emerald-600 py-3 items-center">
              <Text className="text-[12px] font-bold text-white">Save Patient</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function buildDateOptions() {
  const options = [];
  const base = new Date();

  for (let i = 0; i < 5; i += 1) {
    const date = new Date(base);
    date.setDate(base.getDate() + i);
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
      date.getDate()
    ).padStart(2, '0')}`;
    const weekday =
      i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-IN', { weekday: 'short' });

    options.push({
      iso,
      weekday,
      day: date.getDate(),
      month: date.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }

  return options;
}

function doctorInitials(name = '') {
  return name
    .replace(/^dr\.?\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function slotToMinutes(slot) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(slot || '').trim());
  if (!match) return null;

  let hours = Number(match[1]) % 12;
  const minutes = Number(match[2]);
  if (match[3].toUpperCase() === 'PM') hours += 12;

  return hours * 60 + minutes;
}

/**
 * 3. Book Appointment Modal
 */
export function BookAppointmentModal({ visible, onClose, onSave, defaultPatientName, doctors = [] }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const dateOptions = useMemo(() => buildDateOptions(), []);
  const [patientName, setPatientName] = useState(defaultPatientName || '');
  const [doctorId, setDoctorId] = useState(null);
  const [consultType, setConsultType] = useState('IN_CLINIC'); // 'IN_CLINIC' | 'TELEHEALTH'
  const [selectedDate, setSelectedDate] = useState(() => dateOptions[0].iso);
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [symptom, setSymptom] = useState('Routine Checkup');
  const [booking, setBooking] = useState(false);
  const [nowMinutes, setNowMinutes] = useState(() => {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  });

  const doctorsList = doctors.map((doc) => ({
    id: doc.id,
    name:
      doc.displayName ||
      [doc.profile?.firstname, doc.profile?.lastname].filter(Boolean).join(' ') ||
      'Doctor',
    specialty: doc.profile?.info?.specialty || doc.specialty || 'General Medicine',
    fee: doc.profile?.info?.fee || '₹800',
    cabin: doc.profile?.info?.cabin || 'OPD',
  }));

  useEffect(() => {
    if (!visible) {
      setBooking(false);
      return;
    }
    const firstDoctor = doctorsList.find((doc) => doc.id);
    setDoctorId(firstDoctor?.id || null);
    if (defaultPatientName) setPatientName(defaultPatientName);
  }, [visible, doctors.length]);

  const morningSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:45 AM', '11:30 AM'];
  const eveningSlots = ['02:00 PM', '02:45 PM', '03:30 PM', '04:15 PM', '05:00 PM'];
  const symptomTags = ['Routine Checkup', 'Follow-up Review', 'Chest Discomfort', 'Migraine / Headache', 'High Blood Pressure', 'Lab Report Discussion'];

  const selectedDoctor = doctorsList.find((doc) => doc.id && doc.id === doctorId) || null;
  const doctorName = selectedDoctor?.name || '';
  const specialty = selectedDoctor?.specialty || 'General Medicine';

  const isToday = selectedDate === dateOptions[0].iso;
  const isSlotPast = (slot) => {
    if (!isToday) return false;
    const minutes = slotToMinutes(slot);
    return minutes != null && minutes <= nowMinutes;
  };
  const hasAvailableSlot = [...morningSlots, ...eveningSlots].some((slot) => !isSlotPast(slot));
  const canConfirm =
    Boolean(doctorId) && (!isToday || (hasAvailableSlot && !isSlotPast(timeSlot)));

  useEffect(() => {
    if (!visible) return;
    const tick = () => {
      const now = new Date();
      setNowMinutes(now.getHours() * 60 + now.getMinutes());
    };
    tick();
    const interval = setInterval(tick, 30000);
    return () => clearInterval(interval);
  }, [visible]);

  useEffect(() => {
    if (!visible || !isToday || !isSlotPast(timeSlot)) return;
    const nextSlot = [...morningSlots, ...eveningSlots].find((slot) => !isSlotPast(slot));
    if (nextSlot) setTimeSlot(nextSlot);
  }, [visible, selectedDate, nowMinutes, timeSlot]);

  const handleClose = () => {
    if (booking) return;
    onClose();
  };

  const handleSave = async () => {
    if (booking) return;
    if (!patientName.trim()) {
      Alert.alert('Patient name required', 'Please enter the patient name before booking.');
      return;
    }
    if (!doctorId) {
      Alert.alert(
        'Select a doctor',
        'No doctor is available yet. Please wait for the specialist list to load and select one.'
      );
      return;
    }
    if (isToday && isSlotPast(timeSlot)) {
      Alert.alert(
        'Time slot unavailable',
        'That time has already passed. Please choose a later slot or another date.'
      );
      return;
    }
    const newApt = {
      id: `apt-${Date.now()}`,
      token: `A-0${Math.floor(5 + Math.random() * 20)}`,
      patientName: patientName.trim(),
      doctorId,
      doctorName,
      specialty,
      timeSlot,
      date: selectedDate,
      type: consultType === 'TELEHEALTH' ? 'Telemedicine Video' : 'In-Clinic OPD',
      consultType,
      priority: 'Normal',
      status: 'SCHEDULED',
      symptoms: symptom,
    };
    setBooking(true);
    try {
      const result = onSave ? await onSave(newApt) : true;
      if (result !== false) {
        onClose();
      }
    } finally {
      setBooking(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-end bg-black/70"
      >
        <Pressable className="absolute inset-0" onPress={handleClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 16),
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          {/* Drag Handle */}
          <View className="mb-2.5 items-center">
            <View className={`h-1 w-10 rounded-full ${palette.surfaceAlt}`} />
          </View>

          {/* Header */}
          <View className="mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2.5">
              <View className="h-10 w-10 items-center justify-center rounded-[14px] bg-sky-500/15">
                <Ionicons name="calendar" size={19} color="#0284c7" />
              </View>
              <View>
                <Text className={`text-[16px] font-bold ${palette.text}`}>Book Consultation</Text>
                <Text className={`text-[10.5px] ${palette.textMuted}`}>OPD queue or telemedicine slot</Text>
              </View>
            </View>
            <Pressable
              onPress={handleClose}
              disabled={booking}
              className={`h-8 w-8 items-center justify-center rounded-full ${palette.surfaceAlt} ${
                booking ? 'opacity-40' : ''
              }`}
            >
              <Ionicons name="close" size={16} color={palette.textMutedColor} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            <View className="gap-3">
              {/* Consultation Type Toggle */}
              <View className={`flex-row rounded-[14px] p-1 ${palette.surfaceInset}`}>
                {[
                  { key: 'IN_CLINIC', label: 'In-Clinic OPD', icon: 'business-outline', active: 'bg-sky-600' },
                  { key: 'TELEHEALTH', label: 'Telemedicine', icon: 'videocam-outline', active: 'bg-blue-600' },
                ].map((option) => {
                  const isActive = consultType === option.key;
                  return (
                    <Pressable
                      key={option.key}
                      onPress={() => setConsultType(option.key)}
                      className={`flex-1 flex-row items-center justify-center gap-1.5 rounded-[11px] py-2 ${
                        isActive ? `${option.active} shadow-sm` : 'transparent'
                      }`}
                    >
                      <Ionicons
                        name={option.icon}
                        size={14}
                        color={isActive ? '#ffffff' : palette.textMutedColor}
                      />
                      <Text
                        className={`text-[11.5px] font-bold ${
                          isActive ? 'text-white' : palette.text
                        }`}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Patient */}
              <View>
                <Text className={`mb-1.5 text-[10px] font-bold uppercase tracking-[0.6px] ${palette.textMuted}`}>
                  Patient
                </Text>
                <TextInput
                  value={patientName}
                  onChangeText={setPatientName}
                  placeholder="Enter patient name"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] border px-3 py-2.5 text-[12.5px] font-semibold ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              {/* Doctor Selection */}
              <View>
                <View className="mb-1.5 flex-row items-center justify-between">
                  <Text className={`text-[10px] font-bold uppercase tracking-[0.6px] ${palette.textMuted}`}>
                    Select Doctor
                  </Text>
                  <Text className={`text-[9.5px] ${palette.textMuted}`}>
                    {doctorsList.length} available
                  </Text>
                </View>
                {doctorsList.length === 0 ? (
                  <View
                    className={`flex-row items-center gap-2 rounded-[14px] border px-3 py-3 ${palette.border} ${palette.surfaceInset}`}
                  >
                    <ActivityIndicator size="small" color="#0284c7" />
                    <Text className={`text-[11px] ${palette.textMuted}`}>
                      Fetching available specialists…
                    </Text>
                  </View>
                ) : (
                <View className="gap-1.5">
                  {doctorsList.map((doc) => {
                    const isSel = Boolean(doc.id) && doctorId === doc.id;
                    return (
                      <Pressable
                        key={doc.id || doc.name}
                        disabled={!doc.id}
                        onPress={() => setDoctorId(doc.id)}
                        className={`flex-row items-center gap-2.5 rounded-[14px] border px-2.5 py-2 ${
                          isSel
                            ? 'border-sky-500 bg-sky-500/10'
                            : `${palette.border} ${palette.surfaceInset}`
                        } ${!doc.id ? 'opacity-50' : ''}`}
                      >
                        <View
                          className={`h-9 w-9 items-center justify-center rounded-full ${
                            isSel ? 'bg-sky-600' : 'bg-sky-500/15'
                          }`}
                        >
                          <Text
                            className={`text-[10.5px] font-bold ${
                              isSel ? 'text-white' : 'text-sky-700'
                            }`}
                          >
                            {doctorInitials(doc.name)}
                          </Text>
                        </View>
                        <View className="flex-1">
                          <Text
                            className={`text-[12.5px] font-bold ${palette.text}`}
                            numberOfLines={1}
                          >
                            {doc.name}
                          </Text>
                          <Text className={`text-[10px] ${palette.textMuted}`} numberOfLines={1}>
                            {doc.specialty} • {doc.cabin}
                          </Text>
                        </View>
                        <View className="items-end">
                          <Text className="text-[10.5px] font-bold text-emerald-600">{doc.fee}</Text>
                          <View
                            className={`mt-1 h-4 w-4 items-center justify-center rounded-full border ${
                              isSel ? 'border-sky-600 bg-sky-600' : 'border-gray-400/40'
                            }`}
                          >
                            {isSel && <Ionicons name="checkmark" size={10} color="#ffffff" />}
                          </View>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
                )}
              </View>

              {/* Date Selection */}
              <View>
                <Text className={`mb-1.5 text-[10px] font-bold uppercase tracking-[0.6px] ${palette.textMuted}`}>
                  Date
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="flex-row gap-1.5">
                    {dateOptions.map((d) => {
                      const isSel = selectedDate === d.iso;
                      return (
                        <Pressable
                          key={d.iso}
                          onPress={() => setSelectedDate(d.iso)}
                          className={`min-w-[64px] items-center rounded-[12px] border px-2.5 py-1.5 ${
                            isSel
                              ? 'border-sky-600 bg-sky-600'
                              : `${palette.border} ${palette.surfaceInset}`
                          }`}
                        >
                          <Text
                            className={`text-[9px] font-semibold ${
                              isSel ? 'text-sky-100' : palette.textMuted
                            }`}
                          >
                            {d.weekday}
                          </Text>
                          <Text
                            className={`text-[12px] font-bold ${
                              isSel ? 'text-white' : palette.text
                            }`}
                          >
                            {d.day} {d.month}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </ScrollView>
              </View>

              {/* Time Slots */}
              <View>
                <Text className={`mb-1.5 text-[10px] font-bold uppercase tracking-[0.6px] ${palette.textMuted}`}>
                  Time Slot
                </Text>
                <Text className="mb-1 text-[9px] font-semibold text-sky-600">Morning</Text>
                <View className="mb-2 flex-row flex-wrap gap-1.5">
                  {morningSlots.map((slot) => {
                    const disabled = isSlotPast(slot);
                    const isSel = !disabled && timeSlot === slot;
                    return (
                      <Pressable
                        key={slot}
                        disabled={disabled}
                        onPress={() => setTimeSlot(slot)}
                        className={`rounded-[9px] border px-2.5 py-1 ${
                          disabled
                            ? `${palette.border} ${palette.surfaceInset} opacity-40`
                            : isSel
                            ? 'border-emerald-600 bg-emerald-600'
                            : `${palette.border} ${palette.surfaceInset}`
                        }`}
                      >
                        <Text
                          className={`text-[10px] font-semibold ${
                            disabled
                              ? `${palette.textMuted} line-through`
                              : isSel
                              ? 'font-bold text-white'
                              : palette.text
                          }`}
                        >
                          {slot}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text className="mb-1 text-[9px] font-semibold text-sky-600">Afternoon & Evening</Text>
                <View className="flex-row flex-wrap gap-1.5">
                  {eveningSlots.map((slot) => {
                    const disabled = isSlotPast(slot);
                    const isSel = !disabled && timeSlot === slot;
                    return (
                      <Pressable
                        key={slot}
                        disabled={disabled}
                        onPress={() => setTimeSlot(slot)}
                        className={`rounded-[9px] border px-2.5 py-1 ${
                          disabled
                            ? `${palette.border} ${palette.surfaceInset} opacity-40`
                            : isSel
                            ? 'border-emerald-600 bg-emerald-600'
                            : `${palette.border} ${palette.surfaceInset}`
                        }`}
                      >
                        <Text
                          className={`text-[10px] font-semibold ${
                            disabled
                              ? `${palette.textMuted} line-through`
                              : isSel
                              ? 'font-bold text-white'
                              : palette.text
                          }`}
                        >
                          {slot}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                {isToday && !hasAvailableSlot && (
                  <Text className="mt-1.5 text-[9.5px] font-medium text-amber-600">
                    All slots for today have passed. Please choose another date.
                  </Text>
                )}
              </View>

              {/* Reason for visit */}
              <View>
                <Text className={`mb-1.5 text-[10px] font-bold uppercase tracking-[0.6px] ${palette.textMuted}`}>
                  Reason for Visit
                </Text>
                <View className="mb-1.5 flex-row flex-wrap gap-1.5">
                  {symptomTags.map((st) => {
                    const isSel = symptom === st;
                    return (
                      <Pressable
                        key={st}
                        onPress={() => setSymptom(st)}
                        className={`rounded-[8px] border px-2 py-1 ${
                          isSel
                            ? 'border-sky-600 bg-sky-600'
                            : `${palette.border} ${palette.surfaceInset}`
                        }`}
                      >
                        <Text
                          className={`text-[9.5px] font-semibold ${
                            isSel ? 'font-bold text-white' : palette.text
                          }`}
                        >
                          {st}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                <TextInput
                  value={symptom}
                  onChangeText={setSymptom}
                  placeholder="Describe symptoms or reason for visit..."
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] border px-3 py-2.5 text-[11.5px] ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>
            </View>
          </ScrollView>

          <View className="border-t border-gray-200/15 pt-2.5">
            <View className="mb-2 flex-row items-center gap-1.5">
              <Ionicons name="information-circle-outline" size={12} color={palette.textMutedColor} />
              <Text className={`flex-1 text-[9.5px] ${palette.textMuted}`} numberOfLines={1}>
                {!selectedDoctor
                  ? 'Select a doctor to continue'
                  : isToday && !hasAvailableSlot
                  ? 'No slots left today — choose another date'
                  : isToday && isSlotPast(timeSlot)
                  ? 'That time has passed — pick another slot'
                  : `${doctorName} • ${timeSlot}`}
              </Text>
            </View>
            <View className="flex-row gap-2">
              <Pressable
                onPress={handleClose}
                disabled={booking}
                className={`flex-1 items-center rounded-[12px] py-2.5 ${palette.surfaceInset} ${
                  booking ? 'opacity-50' : ''
                }`}
              >
                <Text className={`text-[12px] font-bold ${palette.text}`}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleSave}
                disabled={!canConfirm || booking}
                className={`flex-1 flex-row items-center justify-center gap-1.5 rounded-[12px] py-2.5 ${
                  canConfirm && !booking ? 'bg-sky-600 shadow-md' : 'bg-sky-600/40'
                }`}
              >
                {booking ? (
                  <>
                    <ActivityIndicator size="small" color="#ffffff" />
                    <Text className="text-[12px] font-bold text-white">Booking…</Text>
                  </>
                ) : (
                  <>
                    <Ionicons name="checkmark-circle-outline" size={15} color="#ffffff" />
                    <Text className="text-[12px] font-bold text-white">Confirm Booking</Text>
                  </>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/**
 * 4. Create e-Prescription Modal
 */
export function CreatePrescriptionModal({ visible, onClose, onSave }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [patientName, setPatientName] = useState('');
  const [medicine, setMedicine] = useState('Atorvastatin Calcium 20mg');
  const [dosage, setDosage] = useState('1 - 0 - 1');
  const [duration, setDuration] = useState('14 Days');
  const [notes, setNotes] = useState('Take after meals. Monitor lipid profile after 4 weeks.');

  const handleSave = () => {
    if (!patientName) return;
    onSave &&
      onSave({
        id: `rx-${Date.now()}`,
        patientName,
        medicine,
        dosage,
        duration,
        notes,
        prescribedAt: new Date().toISOString(),
      });
    onClose();
    setPatientName('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-end bg-black/70"
      >
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 28) + 24,
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          <View className="mb-2.5 flex-row items-center justify-between border-b border-gray-200/15 pb-2">
            <Text className={`text-[15px] font-bold ${palette.text}`}>Generate e-Prescription (e-Rx)</Text>
            <Pressable onPress={onClose} className={`rounded-full p-1 ${palette.surfaceAlt}`}>
              <Ionicons name="close" size={18} color={palette.textMutedColor} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            <View className="gap-2">
              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Patient Name *</Text>
                <TextInput
                  value={patientName}
                  onChangeText={setPatientName}
                  placeholder="e.g. Deepika Joshi"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Select Medicine</Text>
                <TextInput
                  value={medicine}
                  onChangeText={setMedicine}
                  placeholder="Medicine name"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              <View className="flex-row gap-2">
                <View className="flex-1">
                  <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Frequency</Text>
                  <View className="flex-row gap-1">
                    {['1-0-1', '1-1-1', '0-1-0', '1-0-0'].map((f) => (
                      <Pressable
                        key={f}
                        onPress={() => setDosage(f)}
                        className={`flex-1 items-center rounded-[8px] py-1.5 ${
                          dosage === f ? 'bg-emerald-600' : palette.surfaceInset
                        }`}
                      >
                        <Text className={`text-[10px] font-bold ${dosage === f ? 'text-white' : palette.text}`}>
                          {f}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Doctor Instructions</Text>
                <TextInput
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Specific instructions"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>
            </View>
          </ScrollView>

          <View className="flex-row gap-2 pt-2 border-t border-gray-200/15">
            <Pressable onPress={onClose} className="flex-1 rounded-[12px] bg-gray-500/15 py-3 items-center">
              <Text className={`text-[12px] font-bold ${palette.text}`}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSave} className="flex-1 rounded-[12px] bg-emerald-600 py-3 items-center">
              <Text className="text-[12px] font-bold text-white">Issue e-Rx</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/**
 * 5. Create Lab Order Modal
 */
export function CreateLabOrderModal({ visible, onClose, onSave }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [patientName, setPatientName] = useState('');
  const [selectedTests, setSelectedTests] = useState(['Complete Blood Count (CBC)']);
  const [priority, setPriority] = useState('Routine');

  const availableTests = [
    'Complete Blood Count (CBC)',
    'Lipid Panel',
    'Serum Creatinine',
    'Thyroid (TSH, T3, T4)',
    'CT Scan / X-Ray',
  ];

  const toggleTest = (test) => {
    setSelectedTests((prev) =>
      prev.includes(test) ? prev.filter((t) => t !== test) : [...prev, test]
    );
  };

  const handleSave = () => {
    if (!patientName) return;
    onSave &&
      onSave({
        id: `lab-${Date.now()}`,
        orderNumber: `LAB-2026-${Math.floor(920 + Math.random() * 80)}`,
        patientName,
        tests: selectedTests,
        priority,
        status: 'PENDING_COLLECTION',
        orderedAt: new Date().toISOString(),
      });
    onClose();
    setPatientName('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-end bg-black/70"
      >
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 28) + 24,
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          <View className="mb-2.5 flex-row items-center justify-between border-b border-gray-200/15 pb-2">
            <Text className={`text-[15px] font-bold ${palette.text}`}>Order Diagnostic Lab Test</Text>
            <Pressable onPress={onClose} className={`rounded-full p-1 ${palette.surfaceAlt}`}>
              <Ionicons name="close" size={18} color={palette.textMutedColor} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            <View className="gap-2">
              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Patient Name *</Text>
                <TextInput
                  value={patientName}
                  onChangeText={setPatientName}
                  placeholder="e.g. Ananya Deshmukh"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Select Tests</Text>
                <View className="flex-row flex-wrap gap-1.5">
                  {availableTests.map((t) => {
                    const isSelected = selectedTests.includes(t);
                    return (
                      <Pressable
                        key={t}
                        onPress={() => toggleTest(t)}
                        className={`rounded-[10px] px-2.5 py-1.5 ${
                          isSelected ? 'bg-cyan-600' : palette.surfaceInset
                        }`}
                      >
                        <Text className={`text-[10px] font-semibold ${isSelected ? 'text-white' : palette.text}`}>
                          {t}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
          </ScrollView>

          <View className="flex-row gap-2 pt-2 border-t border-gray-200/15">
            <Pressable onPress={onClose} className="flex-1 rounded-[12px] bg-gray-500/15 py-3 items-center">
              <Text className={`text-[12px] font-bold ${palette.text}`}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSave} className="flex-1 rounded-[12px] bg-cyan-600 py-3 items-center">
              <Text className="text-[12px] font-bold text-white">Place Lab Order</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/**
 * 6. Create Invoice Modal
 */
export function CreateInvoiceModal({ visible, onClose, onSave }) {
  const { palette } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [patientName, setPatientName] = useState('');
  const [amount, setAmount] = useState('2500');
  const [category, setCategory] = useState('Consultation');

  const handleSave = () => {
    if (!patientName || !amount) return;
    onSave &&
      onSave({
        id: `inv-${Date.now()}`,
        invoiceNumber: `INV-2026-${Math.floor(4500 + Math.random() * 500)}`,
        patientName,
        amount: parseFloat(amount) || 0,
        paidAmount: parseFloat(amount) || 0,
        balance: 0,
        status: 'PAID',
        paymentMethod: 'UPI / PhonePe',
        date: new Date().toISOString().split('T')[0],
      });
    onClose();
    setPatientName('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-end bg-black/70"
      >
        <Pressable className="absolute inset-0" onPress={onClose} />
        <View
          style={{
            maxHeight: '90%',
            paddingBottom: Math.max(insets.bottom, 28) + 24,
          }}
          className={`rounded-t-[28px] p-4 ${palette.surface}`}
        >
          <View className="mb-2.5 flex-row items-center justify-between border-b border-gray-200/15 pb-2">
            <Text className={`text-[15px] font-bold ${palette.text}`}>Generate Medical Invoice</Text>
            <Pressable onPress={onClose} className={`rounded-full p-1 ${palette.surfaceAlt}`}>
              <Ionicons name="close" size={18} color={palette.textMutedColor} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 16 }}
            className="mb-2"
          >
            <View className="gap-2">
              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Patient Name *</Text>
                <TextInput
                  value={patientName}
                  onChangeText={setPatientName}
                  placeholder="e.g. Deepika Joshi"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Billing Category</Text>
                <View className="flex-row flex-wrap gap-1.5">
                  {['Consultation', 'IPD Bed Stay', 'Pharmacy', 'Diagnostic Lab'].map((c) => (
                    <Pressable
                      key={c}
                      onPress={() => setCategory(c)}
                      className={`rounded-[10px] px-2.5 py-1.5 ${
                        category === c ? 'bg-amber-600' : palette.surfaceInset
                      }`}
                    >
                      <Text className={`text-[10px] font-semibold ${category === c ? 'text-white' : palette.text}`}>
                        {c}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View>
                <Text className={`text-[10px] font-semibold mb-1 ${palette.textMuted}`}>Total Amount (₹) *</Text>
                <TextInput
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  placeholder="2500"
                  placeholderTextColor={palette.textMutedColor}
                  className={`rounded-[12px] p-2.5 text-[12px] border ${palette.surfaceInset} ${palette.border} ${palette.text}`}
                />
              </View>
            </View>
          </ScrollView>

          <View className="flex-row gap-2 pt-2 border-t border-gray-200/15">
            <Pressable onPress={onClose} className="flex-1 rounded-[12px] bg-gray-500/15 py-3 items-center">
              <Text className={`text-[12px] font-bold ${palette.text}`}>Cancel</Text>
            </Pressable>
            <Pressable onPress={handleSave} className="flex-1 rounded-[12px] bg-amber-600 py-3 items-center">
              <Text className="text-[12px] font-bold text-white">Generate & Collect</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export { default as IosPortalSwitcherModal } from './IosPortalSwitcherModal';
export { default as IosSignOutModal } from './IosSignOutModal';
export default PatientDetailModal;
