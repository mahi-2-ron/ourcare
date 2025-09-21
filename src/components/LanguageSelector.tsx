import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Languages } from 'lucide-react';

interface LanguageSelectorProps {
  language: string;
  onLanguageChange: (language: string) => void;
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'mr', name: 'मराठी' },
];

export function LanguageSelector({ language, onLanguageChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-xl border border-pink-200 shadow-sm hover:shadow-md transition-all duration-200">
      <Languages className="h-4 w-4 text-pink-600" />
      <Select value={language} onValueChange={onLanguageChange}>
        <SelectTrigger className="w-16 h-6 text-xs border-none bg-transparent p-0 focus:ring-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="border-pink-200">
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code} className="hover:bg-pink-50">
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}