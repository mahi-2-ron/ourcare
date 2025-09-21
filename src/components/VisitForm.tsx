import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Mic, MicOff, Save, FileText, Search, Camera } from 'lucide-react';
import { toast } from 'sonner';

interface VisitFormProps {
  onBack: () => void;
  language: string;
}

export function VisitForm({ onBack, language }: VisitFormProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    patientId: '',
    visitType: '',
    chiefComplaint: '',
    vitals: {
      temperature: '',
      bloodPressure: '',
      pulse: '',
      weight: ''
    },
    examination: '',
    diagnosis: '',
    treatment: '',
    medications: '',
    followUpDate: '',
    vaccinations: [] as string[],
    notes: '',
    images: [] as string[]
  });

  // Load patients from localStorage saved by PatientForm
  const [patients, setPatients] = useState<Array<{ id: string; name: string; age?: string; govtId?: string }>>([]);
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('patients');
      const list = raw ? JSON.parse(raw) : [];
      const mapped = Array.isArray(list)
        ? list.map((p: any) => ({
            id: String(p.id ?? ''),
            name: String(p.name ?? 'Unknown'),
            age: p.age ? String(p.age) : undefined,
            govtId: p.govtId ? String(p.govtId) : undefined,
          }))
        : [];
      setPatients(mapped.reverse());
    } catch {
      setPatients([]);
    }
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const q = searchQuery.toLowerCase();
    return (
      patient.name.toLowerCase().includes(q) ||
      (patient.govtId ? patient.govtId.toLowerCase().includes(q) : false)
    );
  });

  const vaccinations = [
    'BCG', 'Hepatitis B', 'DPT', 'Polio', 'MMR', 'Typhoid', 'Pneumococcal'
  ];

  const handleVoiceInput = (field: string) => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.info('Voice recording started. Speak now...');
      setTimeout(() => {
        setIsRecording(false);
        toast.success('Voice input recorded successfully');
        
        // Simulate different voice inputs based on field
        const voiceTexts = {
          chiefComplaint: 'Patient complains of fever and headache for 2 days',
          examination: 'Patient appears alert and responsive. No obvious distress.',
          diagnosis: 'Possible viral fever. No signs of serious infection.',
          treatment: 'Rest, fluids, and paracetamol for fever',
          notes: 'Patient advised to return if symptoms worsen or persist beyond 3 days'
        };
        
        const text = voiceTexts[field as keyof typeof voiceTexts] || 'Voice input recorded';
        
        if (field.includes('.')) {
          const [parent, child] = field.split('.');
          setFormData(prev => ({
            ...prev,
            [parent]: { ...prev[parent as keyof typeof prev], [child]: text }
          }));
        } else {
          setFormData(prev => ({ ...prev, [field]: text }));
        }
      }, 3000);
    }
  };

  const handleSave = () => {
    if (!selectedPatient || !formData.visitType) {
      toast.error('Please select a patient and visit type');
      return;
    }

    const visits = JSON.parse(localStorage.getItem('visits') || '[]');
    const newVisit = {
      id: Date.now().toString(),
      ...formData,
      patientId: selectedPatient,
      visitDate: new Date().toISOString(),
      status: 'pending_sync',
      providerId: 'current_user'
    };
    visits.push(newVisit);
    localStorage.setItem('visits', JSON.stringify(visits));

    toast.success('Visit recorded successfully! Data saved locally.');
    onBack();
  };

  const handleVaccinationToggle = (vaccination: string) => {
    setFormData(prev => ({
      ...prev,
      vaccinations: prev.vaccinations.includes(vaccination)
        ? prev.vaccinations.filter(v => v !== vaccination)
        : [...prev.vaccinations, vaccination]
    }));
  };

  const handleImageCapture = () => {
    toast.info('Camera feature would open here in mobile app');
    // Simulate adding an image
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, `image_${Date.now()}.jpg`]
    }));
  };

  const translations = {
    en: {
      newVisitRecord: 'New Visit Record',
      selectPatient: 'Select Patient',
      searchPatient: 'Search by name or ID...',
      visitDetails: 'Visit Details',
      visitType: 'Visit Type',
      routineCheckup: 'Routine Checkup',
      ancVisit: 'ANC Visit',
      vaccination: 'Vaccination',
      illness: 'Illness/Complaint',
      followup: 'Follow-up',
      chiefComplaint: 'Chief Complaint',
      chiefComplaintPlaceholder: "Patient's main concern or reason for visit",
      vitalSigns: 'Vital Signs',
      temperature: 'Temperature (°F)',
      bloodPressure: 'Blood Pressure',
      pulse: 'Pulse (bpm)',
      weight: 'Weight (kg)',
      physicalExamination: 'Physical Examination',
      examinationPlaceholder: 'Examination findings',
      vaccinationsGiven: 'Vaccinations Given',
      diagnosis: 'Diagnosis',
      diagnosisPlaceholder: 'Clinical diagnosis',
      treatment: 'Treatment',
      treatmentPlaceholder: 'Treatment provided',
      followUpDate: 'Follow-up Date',
      images: 'Images',
      captureImage: 'Capture Image',
      imagesCaptured: 'image(s) captured',
      additionalNotes: 'Additional Notes',
      notesPlaceholder: 'Additional observations or instructions',
      saveVisitRecord: 'Save Visit Record',
      age: 'Age',
      required: 'Required'
    },
    hi: {
      newVisitRecord: 'नया विज़िट रिकॉर्ड',
      selectPatient: 'मरीज़ चुनें',
      searchPatient: 'नाम या आईडी से खोजें...',
      visitDetails: 'विज़िट विवरण',
      visitType: 'विज़िट प्रकार',
      routineCheckup: 'नियमित जांच',
      ancVisit: 'ANC विज़िट',
      vaccination: 'टीकाकरण',
      illness: 'बीमारी/शिकायत',
      followup: 'अनुवर्ती',
      chiefComplaint: 'मुख्य शिकायत',
      chiefComplaintPlaceholder: 'मरीज़ की मुख्य समस्या या विज़िट का कारण',
      vitalSigns: 'जीवन संकेतक',
      temperature: 'तापमान (°F)',
      bloodPressure: 'रक्तचाप',
      pulse: 'नाड़ी (bpm)',
      weight: 'वजन (kg)',
      physicalExamination: 'शारीरिक जांच',
      examinationPlaceholder: 'जांच के निष्कर्ष',
      vaccinationsGiven: 'दिए गए टीके',
      diagnosis: 'निदान',
      diagnosisPlaceholder: 'नैदानिक निदान',
      treatment: 'उपचार',
      treatmentPlaceholder: 'प्रदान किया गया उपचार',
      followUpDate: 'अनुवर्ती तिथि',
      images: 'चित्र',
      captureImage: 'तस्वीर लें',
      imagesCaptured: 'तस्वीर(ें) ली गईं',
      additionalNotes: 'अतिरिक्त टिप्पणियाँ',
      notesPlaceholder: 'अतिरिक्त अवलोकन या निर्देश',
      saveVisitRecord: 'विज़िट रिकॉर्ड सहेजें',
      age: 'उम्र',
      required: 'आवश्यक'
    },
    kn: {
      newVisitRecord: 'ಹೊಸ ಭೇಟಿ ದಾಖಲೆ',
      selectPatient: 'ರೋಗಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      searchPatient: 'ಹೆಸರು ಅಥವಾ ಐಡಿಯಿಂದ ಹುಡುಕಿ...',
      visitDetails: 'ಭೇಟಿ ವಿವರಗಳು',
      visitType: 'ಭೇಟಿ ಪ್ರಕಾರ',
      routineCheckup: 'ವಾಡಿಕೆಯ ಪರೀಕ್ಷೆ',
      ancVisit: 'ANC ಭೇಟಿ',
      vaccination: 'ಲಸಿಕೆ',
      illness: 'ಅನಾರೋಗ್ಯ/ದೂರು',
      followup: 'ಮುಂದಿನ ಭೇಟಿ',
      chiefComplaint: 'ಮುಖ್ಯ ದೂರು',
      chiefComplaintPlaceholder: 'ರೋಗಿಯ ಮುಖ್ಯ ಸಮಸ್ಯೆ ಅಥವಾ ಭೇಟಿಯ ಕಾರಣ',
      vitalSigns: 'ಜೀವನ ಸಂಕೇತಗಳು',
      temperature: 'ತಾಪಮಾನ (°F)',
      bloodPressure: 'ರಕ್ತದೊತ್ತಡ',
      pulse: 'ನಾಡಿ (bpm)',
      weight: 'ತೂಕ (kg)',
      physicalExamination: 'ಶಾರೀರಿಕ ಪರೀಕ್ಷೆ',
      examinationPlaceholder: 'ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶಗಳು',
      vaccinationsGiven: 'ನೀಡಿದ ಲಸಿಕೆಗಳು',
      diagnosis: 'ರೋಗನಿರ್ಣಯ',
      diagnosisPlaceholder: 'ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ',
      treatment: 'ಚಿಕಿತ್ಸೆ',
      treatmentPlaceholder: 'ನೀಡಿದ ಚಿಕಿತ್ಸೆ',
      followUpDate: 'ಮುಂದಿನ ಭೇಟಿಯ ದಿನಾಂಕ',
      images: 'ಚಿತ್ರಗಳು',
      captureImage: 'ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ',
      imagesCaptured: 'ಚಿತ್ರ(ಗಳು) ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ',
      additionalNotes: 'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿಗಳು',
      notesPlaceholder: 'ಹೆಚ್ಚುವರಿ ಅವಲೋಕನಗಳು ಅಥವಾ ಸೂಚನೆಗಳು',
      saveVisitRecord: 'ಭೇಟಿ ದಾಖಲೆಯನ್ನು ಉಳಿಸಿ',
      age: 'ವಯಸ್ಸು',
      required: 'ಅಗತ್ಯವಿದೆ'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card soft-shadow p-4 rounded-2xl border-pink-200/50">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-xl gradient-text">{t.newVisitRecord}</h2>
        </div>
      </div>

      {/* Patient Selection */}
      <Card className="glass-card soft-shadow border-pink-200/50 shadow-xl rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-pink-800">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
              <Search className="h-5 w-5 text-white" />
            </div>
            <span className="gradient-text">{t.selectPatient}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t.searchPatient}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
              />
            </div>
          </div>
          
          {searchQuery && (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedPatient === patient.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                  }`}
                  onClick={() => {
                    setSelectedPatient(patient.id);
                    setSearchQuery(patient.name);
                  }}
                >
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-sm opacity-70">{t.age}: {patient.age} | ID: {patient.govtId}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Visit Form */}
      {selectedPatient && (
        <Card className="glass-card soft-shadow border-pink-200/50 shadow-xl rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
{t.visitDetails}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Visit Type */}
            <div className="space-y-2">
              <Label>{t.visitType} *</Label>
              <Select value={formData.visitType} onValueChange={(value) => setFormData(prev => ({ ...prev, visitType: value }))}>
                <SelectTrigger className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl">
                  <SelectValue placeholder="Select visit type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="routine">{t.routineCheckup}</SelectItem>
                  <SelectItem value="anc">{t.ancVisit}</SelectItem>
                  <SelectItem value="vaccination">{t.vaccination}</SelectItem>
                  <SelectItem value="illness">{t.illness}</SelectItem>
                  <SelectItem value="followup">{t.followup}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Chief Complaint */}
            <div className="space-y-2">
              <Label>{t.chiefComplaint}</Label>
              <div className="flex gap-2">
                <Textarea
                  value={formData.chiefComplaint}
                  onChange={(e) => setFormData(prev => ({ ...prev, chiefComplaint: e.target.value }))}
                  placeholder={t.chiefComplaintPlaceholder}
                  className="min-h-[60px]"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleVoiceInput('chiefComplaint')}
                  className={isRecording ? 'bg-red-100' : ''}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Vitals */}
            <div className="space-y-2">
              <Label>{t.vitalSigns}</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm">{t.temperature}</Label>
                  <Input
                    value={formData.vitals.temperature}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vitals: { ...prev.vitals, temperature: e.target.value }
                    }))}
                    placeholder="98.6"
                    className="h-10 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-sm">{t.bloodPressure}</Label>
                  <Input
                    value={formData.vitals.bloodPressure}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vitals: { ...prev.vitals, bloodPressure: e.target.value }
                    }))}
                    placeholder="120/80"
                    className="h-10 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-sm">{t.pulse}</Label>
                  <Input
                    value={formData.vitals.pulse}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vitals: { ...prev.vitals, pulse: e.target.value }
                    }))}
                    placeholder="72"
                    className="h-10 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-sm">{t.weight}</Label>
                  <Input
                    value={formData.vitals.weight}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      vitals: { ...prev.vitals, weight: e.target.value }
                    }))}
                    placeholder="65"
                    className="h-10 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Examination */}
            <div className="space-y-2">
              <Label>{t.physicalExamination}</Label>
              <div className="flex gap-2">
                <Textarea
                  value={formData.examination}
                  onChange={(e) => setFormData(prev => ({ ...prev, examination: e.target.value }))}
                  placeholder={t.examinationPlaceholder}
                  className="min-h-[60px] border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleVoiceInput('examination')}
                  className={`h-10 w-10 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                    isRecording ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' : 'hover:bg-pink-50 text-pink-600'
                  }`}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Vaccinations */}
            {formData.visitType === 'vaccination' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>{t.vaccinationsGiven}</Label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFormData(prev => ({ ...prev, vaccinations: [...vaccinations] }))
                      }
                    >
                      Select all
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setFormData(prev => ({ ...prev, vaccinations: [] }))
                      }
                    >
                      Clear all
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-pink-700">
                  Selected: {formData.vaccinations.length}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {vaccinations.map((v) => {
                    const active = formData.vaccinations.includes(v);
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => handleVaccinationToggle(v)}
                        className={`px-3 py-2 rounded-lg border text-sm transition-all text-left ${
                          active
                            ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white border-green-400 shadow'
                            : 'bg-white/80 border-pink-200 hover:bg-white'
                        }`}
                        aria-pressed={active}
                      >
                        {v}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Diagnosis & Treatment */}
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label>{t.diagnosis}</Label>
                <div className="flex gap-2">
                  <Input
                    value={formData.diagnosis}
                    onChange={(e) => setFormData(prev => ({ ...prev, diagnosis: e.target.value }))}
                    placeholder={t.diagnosisPlaceholder}
                    className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVoiceInput('diagnosis')}
                    className={`h-12 w-12 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                      isRecording ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' : 'hover:bg-pink-50 text-pink-600'
                    }`}
                  >
                    {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.treatment}</Label>
                <div className="flex gap-2">
                  <Textarea
                    value={formData.treatment}
                    onChange={(e) => setFormData(prev => ({ ...prev, treatment: e.target.value }))}
                    placeholder={t.treatmentPlaceholder}
                    className="min-h-[60px] border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVoiceInput('treatment')}
                    className={`h-12 w-12 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                      isRecording ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' : 'hover:bg-pink-50 text-pink-600'
                    }`}
                  >
                    {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Follow-up Date */}
            <div className="space-y-2">
              <Label>{t.followUpDate}</Label>
              <Input
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData(prev => ({ ...prev, followUpDate: e.target.value }))}
                className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
              />
            </div>

            {/* Images */}
            <div className="space-y-2">
              <Label>{t.images}</Label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleImageCapture}
                  className="flex-1 pill-button h-12 border-pink-200 bg-white/70 hover:bg-white text-pink-700 transition-all duration-200"
                >
                  <Camera className="h-4 w-4 mr-2" />
{t.captureImage}
                </Button>
              </div>
              {formData.images.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  {formData.images.length} image(s) captured
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label>Additional Notes</Label>
              <div className="flex gap-2">
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional observations or instructions"
                  className="min-h-[80px] border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleVoiceInput('notes')}
                  className={`h-12 w-12 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                    isRecording ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' : 'hover:bg-pink-50 text-pink-600'
                  }`}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Save Button */}
            <Button
              className="w-full h-14 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 pill-button"
              onClick={handleSave}
            >
              <Save className="h-5 w-5 mr-3" />
              💾 Save Visit Record
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}