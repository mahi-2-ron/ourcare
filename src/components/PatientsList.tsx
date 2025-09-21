import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ArrowLeft, Users, Search, User, Calendar, FileText, Download, MoreHorizontal } from 'lucide-react';

interface PatientsListProps {
  onBack: () => void;
}

interface PatientItem {
  id: string;
  name: string;
  age?: string;
  gender?: string;
  createdAt?: string;
  status?: string;
  phone?: string;
  address?: string;
  govtId?: string;
}

export const PatientsList: React.FC<PatientsListProps> = ({ onBack }) => {
  const [items, setItems] = useState<PatientItem[]>([]);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'createdAt'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('patients');
      const list = raw ? (JSON.parse(raw) as any[]) : [];
      const mapped: PatientItem[] = Array.isArray(list)
        ? list.map((p) => ({
            id: String(p.id ?? ''),
            name: String(p.name ?? 'Unknown'),
            age: p.age ? String(p.age) : undefined,
            gender: p.gender ? String(p.gender) : undefined,
            phone: p.phone ? String(p.phone) : undefined,
            address: p.address ? String(p.address) : undefined,
            govtId: p.govtId ? String(p.govtId) : undefined,
            createdAt: p.createdAt ? String(p.createdAt) : undefined,
            status: p.status ? String(p.status) : undefined,
          }))
        : [];
      setItems(mapped);
    } catch {
      setItems([]);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let data = items.filter((p) =>
      !q || p.name.toLowerCase().includes(q) ||
      (p.phone && p.phone.toLowerCase().includes(q)) ||
      (p.govtId && p.govtId.toLowerCase().includes(q))
    );
    data = data.sort((a, b) => {
      if (sortBy === 'name') {
        return sortDir === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      const ad = new Date(a.createdAt ?? 0).getTime();
      const bd = new Date(b.createdAt ?? 0).getTime();
      return sortDir === 'asc' ? ad - bd : bd - ad;
    });
    return data;
  }, [items, query, sortBy, sortDir]);

  const toggleSort = (key: 'name' | 'createdAt') => {
    if (sortBy === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(key);
      setSortDir('asc');
    }
  };

  const formatWhen = (iso?: string) => {
    if (!iso) return '—';
    const d = new Date(iso);
    const diffMs = Date.now() - d.getTime();
    const m = Math.floor(diffMs / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hr${h > 1 ? 's' : ''} ago`;
    const days = Math.floor(h / 24);
    if (days === 1) return 'yesterday';
    return `${days} days ago`;
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'synced':
        return 'bg-gradient-to-r from-green-400 to-emerald-500 text-white';
      case 'pending':
        return 'bg-gradient-to-r from-amber-400 to-orange-500 text-white';
      case 'error':
        return 'bg-gradient-to-r from-red-400 to-rose-500 text-white';
      default:
        return 'bg-gradient-to-r from-gray-400 to-slate-500 text-white';
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(filtered, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `patients_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card soft-shadow p-4 rounded-2xl border-pink-200/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-xl gradient-text flex items-center gap-2">
                <Users className="h-5 w-5" /> Patients
              </h2>
              <p className="text-sm text-pink-600 mt-1">
                {filtered.length} of {items.length} patients
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              className="pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <Card className="glass-card soft-shadow border-pink-200/50 shadow-xl rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-pink-800 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              All Patients
            </span>
            <div className="flex gap-2 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-pink-400" />
                <Input
                  placeholder="Search by name, phone, or ID..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10 h-10 w-64 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                />
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Sort Headers */}
          <div className="grid grid-cols-5 gap-4 text-sm font-medium text-pink-800 px-4 py-2 bg-pink-50/50 rounded-xl">
            <button
              onClick={() => toggleSort('name')}
              className="text-left flex items-center gap-1 hover:text-pink-900 transition-colors"
            >
              <User className="h-4 w-4" />
              Name {sortBy==='name' ? (sortDir==='asc'?'↑':'↓') : ''}
            </button>
            <div className="text-center">Age</div>
            <div className="text-center">Gender</div>
            <div className="text-center">Status</div>
            <button
              onClick={() => toggleSort('createdAt')}
              className="text-left flex items-center gap-1 hover:text-pink-900 transition-colors"
              style={{marginLeft: 'auto', width: 'fit-content'}}
            >
              <Calendar className="h-4 w-4" />
              Added {sortBy==='createdAt' ? (sortDir==='asc'?'↑':'↓') : ''}
            </button>
          </div>

          {/* Patient List */}
          <div className="space-y-2">
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-pink-400" />
                </div>
                <h3 className="text-lg font-medium text-pink-800 mb-2">
                  {query ? 'No matching patients' : 'No patients registered'}
                </h3>
                <p className="text-pink-600 mb-4">
                  {query ? 'Try adjusting your search terms' : 'Start by registering your first patient'}
                </p>
                {query && (
                  <Button
                    variant="outline"
                    onClick={() => setQuery('')}
                    className="pill-button border-pink-200 text-pink-700 hover:bg-pink-50"
                  >
                    Clear search
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    className="grid grid-cols-5 gap-4 items-center p-4 bg-white/60 border border-pink-100 rounded-xl hover:bg-white/80 hover:border-pink-200 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-pink-900">{p.name}</div>
                        {p.govtId && (
                          <div className="text-xs text-pink-600">ID: {p.govtId}</div>
                        )}
                      </div>
                    </div>
                    <div className="text-center text-pink-700 font-medium">
                      {p.age ? `${p.age} yrs` : '—'}
                    </div>
                    <div className="text-center text-pink-700">
                      {p.gender ? p.gender.charAt(0).toUpperCase() : '—'}
                    </div>
                    <div className="flex justify-center">
                      <Badge className={getStatusColor(p.status)}>
                        {p.status ?? 'pending'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-pink-700">
                        {formatWhen(p.createdAt)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
