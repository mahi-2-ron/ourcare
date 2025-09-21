import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Mic, MicOff, Save, User } from 'lucide-react';
import { toast } from 'sonner';

interface PatientFormProps {
  onBack: () => void;
  language: string;
}

export function PatientForm({ onBack, language }: PatientFormProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    govtId: '',
    phone: '',
    address: '',
    familyId: '',
    language: language,
    emergencyContact: '',
    notes: ''
  });

  const handleVoiceInput = (field: string) => {
    setIsRecording(!isRecording);
    // Simulate voice input
    if (!isRecording) {
      toast.info('Voice recording started. Speak now...');
      setTimeout(() => {
        setIsRecording(false);
        toast.success('Voice input recorded successfully');
        // Simulate transcribed text
        if (field === 'notes') {
          setFormData(prev => ({ 
            ...prev, 
            [field]: prev[field] + ' Patient appears healthy and cooperative. No immediate concerns observed.' 
          }));
        }
      }, 3000);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.age || !formData.gender) {
      toast.error('Please fill in required fields');
      return;
    }

    // Simulate saving to local storage
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const newPatient = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      status: 'pending_sync'
    };
    patients.push(newPatient);
    localStorage.setItem('patients', JSON.stringify(patients));

    toast.success('Patient registered successfully! Data saved locally.');
    onBack();
  };

  const translations = {
    en: {
      newPatient: 'New Patient Registration',
      name: 'Full Name',
      age: 'Age',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      other: 'Other',
      govtId: 'Government ID',
      phone: 'Phone Number',
      address: 'Address',
      familyId: 'Family ID',
      emergencyContact: 'Emergency Contact',
      notes: 'Notes',
      required: 'Required',
      save: 'Save Patient'
    },
    hi: {
      newPatient: 'नया मरीज़ पंजीकरण',
      name: 'पूरा नाम',
      age: 'उम्र',
      gender: 'लिंग',
      male: 'पुरुष',
      female: 'महिला',
      other: 'अन्य',
      govtId: 'सरकारी पहचान',
      phone: 'फोन नंबर',
      address: 'पता',
      familyId: 'परिवार आईडी',
      emergencyContact: 'आपातकालीन संपर्क',
      notes: 'टिप्पणियाँ',
      required: 'आवश्यक',
      save: 'मरीज़ सहेजें'
    },
    kn: {
      newPatient: 'ಹೊಸ ರೋಗಿ ನೋಂದಣಿ',
      name: 'ಪೂರ್ಣ ಹೆಸರು',
      age: 'ವಯಸ್ಸು',
      gender: 'ಲಿಂಗ',
      male: 'ಪುರುಷ',
      female: 'ಮಹಿಳೆ',
      other: 'ಇತರೆ',
      govtId: 'ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ',
      phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      address: 'ವಿಳಾಸ',
      familyId: 'ಕುಟುಂಬ ಐಡಿ',
      emergencyContact: 'ತುರ್ತು ಸಂಪರ್ಕ',
      notes: 'ಟಿಪ್ಪಣಿಗಳು',
      required: 'ಅಗತ್ಯವಿದೆ',
      save: 'ರೋಗಿಯನ್ನು ಉಳಿಸಿ'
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
          <h2 className="text-xl gradient-text">{t.newPatient}</h2>
        </div>
      </div>

      <Card className="glass-card soft-shadow border-pink-200/50 shadow-xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-pink-800">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center">
              <User className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl gradient-text">Patient Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Name */}
          <div className="space-y-3">
            <Label htmlFor="name" className="text-pink-800 font-medium flex items-center gap-2">
              {t.name} <span className="text-red-500">*</span>
            </Label>
            <div className="flex gap-3">
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter full name"
                className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl pill-button"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleVoiceInput('name')}
                className={`h-12 w-12 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                  isRecording
                    ? 'bg-red-100 border-red-300 text-red-600 animate-pulse'
                    : 'hover:bg-pink-50 text-pink-600'
                }`}
              >
                {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Age and Gender */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">
                {t.age} <span className="text-red-500">*</span>
              </Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                placeholder="Age"
                className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">
                {t.gender} <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">{t.male}</SelectItem>
                  <SelectItem value="female">{t.female}</SelectItem>
                  <SelectItem value="other">{t.other}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Government ID */}
          <div className="space-y-2">
            <Label htmlFor="govtId">{t.govtId}</Label>
            <Input
              id="govtId"
              value={formData.govtId}
              onChange={(e) => setFormData(prev => ({ ...prev, govtId: e.target.value }))}
              placeholder="Aadhaar, Voter ID, etc."
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">{t.phone}</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+91 XXXXX XXXXX"
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
            />
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address">{t.address}</Label>
            <div className="flex gap-2">
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Full address"
                className="min-h-[60px] border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleVoiceInput('address')}
                className={`h-12 w-12 pill-button border-pink-200 transition-all duration-200 bg-white/70 ${
                  isRecording ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' : 'hover:bg-pink-50 text-pink-600'
                }`}
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Family ID */}
          <div className="space-y-2">
            <Label htmlFor="familyId">{t.familyId}</Label>
            <Input
              id="familyId"
              value={formData.familyId}
              onChange={(e) => setFormData(prev => ({ ...prev, familyId: e.target.value }))}
              placeholder="Family identifier"
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
            />
          </div>

          {/* Emergency Contact */}
          <div className="space-y-2">
            <Label htmlFor="emergencyContact">{t.emergencyContact}</Label>
            <Input
              id="emergencyContact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
              placeholder="Emergency contact number"
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">{t.notes}</Label>
            <div className="flex gap-2">
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes or observations"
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
            {t.save}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}