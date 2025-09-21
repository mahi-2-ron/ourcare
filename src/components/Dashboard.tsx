import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  UserPlus, 
  FileText, 
  Calendar, 
  Users, 
  Activity, 
  AlertCircle,
  LogOut,
  Search,
  Shield,
  BarChart3
} from 'lucide-react';

interface DashboardProps {
  userRole: 'asha' | 'phc' | 'supervisor';
  onNavigate: (view: 'dashboard' | 'new-patient' | 'new-visit' | 'patients') => void;
  onLogout: () => void;
}

export function Dashboard({ userRole, onNavigate, onLogout }: DashboardProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [patients, setPatients] = useState<Array<{ id: string; name: string; lastVisit: string; status: string }>>([]);
  const roleNames = {
    asha: 'ASHA Worker',
    phc: 'PHC Nurse/Doctor',
    supervisor: 'Supervisor/ANM'
  };

  // Mock data
  const stats = {
    asha: {
      todayVisits: 8,
      pendingReminders: 3,
      recentPatients: 15,
      syncPending: 2
    },
    phc: {
      reviewPending: 12,
      validationsDue: 5,
      reportsGenerated: 3,
      conflictsToResolve: 1
    },
    supervisor: {
      totalWorkers: 25,
      flaggedRecords: 4,
      completionRate: 87,
      syncIssues: 2
    }
  };

  const reminders = [
    { id: 1, patient: 'Priya Sharma', type: 'Vaccination', due: 'Today', urgent: true },
    { id: 2, patient: 'Amit Kumar', type: 'ANC Checkup', due: 'Tomorrow', urgent: false },
    { id: 3, patient: 'Meera Devi', type: 'Follow-up', due: 'In 2 days', urgent: false },
  ];

  // Load patients saved in localStorage by PatientForm
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('patients');
      const list = raw ? JSON.parse(raw) : [];
      const items = Array.isArray(list)
        ? list.map((p: any) => ({
            id: String(p.id ?? ''),
            name: String(p.name ?? 'Unknown'),
            lastVisit: formatRelativeTime(p.createdAt ?? new Date().toISOString()),
            status: String(p.status ?? 'pending'),
          }))
        : [];
      setPatients(items.reverse()); // newest first
    } catch (e) {
      setPatients([]);
    }
  }, []);

  function formatRelativeTime(isoDate: string): string {
    const d = new Date(isoDate);
    const diffMs = Date.now() - d.getTime();
    const m = Math.floor(diffMs / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
    const days = Math.floor(h / 24);
    if (days === 1) return 'yesterday';
    return `${days} days ago`;
  }

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(p => p.name.toLowerCase().includes(q));
  }, [searchQuery, patients]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card soft-shadow p-6 rounded-2xl border-pink-200/50">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl gradient-text">Welcome back!</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <p className="text-pink-700 font-medium">{roleNames[userRole]}</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onLogout}
            className="border-pink-200 text-pink-700 hover:bg-pink-50 hover:border-pink-300 transition-all duration-200"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-6">
        <Button 
          className="h-32 flex-col gap-3 bg-gradient-to-br from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-2xl border-0"
          onClick={() => onNavigate('new-patient')}
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <UserPlus className="h-6 w-6" />
          </div>
          <span className="font-medium">New Patient</span>
        </Button>
        <Button 
          className="h-32 flex-col gap-3 bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-2xl border-0"
          onClick={() => onNavigate('new-visit')}
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <FileText className="h-6 w-6" />
          </div>
          <span className="font-medium">New Visit</span>
        </Button>
      </div>

      {/* Stats Cards */}
      {userRole === 'asha' && (
        <div className="grid grid-cols-2 gap-6">
          <Card className="glass-card soft-shadow border-pink-200/50 transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Today's Visits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">{stats.asha.todayVisits}</div>
              <p className="text-xs text-green-600 mt-1">+2 from yesterday</p>
            </CardContent>
          </Card>
          <Card className="glass-card border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Pending Reminders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{stats.asha.pendingReminders}</div>
              <p className="text-xs text-orange-600 mt-1">Due today</p>
            </CardContent>
          </Card>
        </div>
      )}

      {userRole === 'phc' && (
        <div className="grid grid-cols-2 gap-6">
          <Card className="glass-card border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Reviews Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.phc.reviewPending}</div>
              <p className="text-xs text-blue-600 mt-1">Needs attention</p>
            </CardContent>
          </Card>
          <Card className="glass-card border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Validations Due
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{stats.phc.validationsDue}</div>
              <p className="text-xs text-orange-600 mt-1">Ready to validate</p>
            </CardContent>
          </Card>
        </div>
      )}

      {userRole === 'supervisor' && (
        <div className="grid grid-cols-2 gap-6">
          <Card className="glass-card border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-400 to-indigo-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <Users className="h-4 w-4" />
                Active Workers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">{stats.supervisor.totalWorkers}</div>
              <p className="text-xs text-purple-600 mt-1">Online now</p>
            </CardContent>
          </Card>
          <Card className="glass-card border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2"></div>
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm text-pink-800 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.supervisor.completionRate}%</div>
              <p className="text-xs text-green-600 mt-1">Target: 90%</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Reminders */}
      {(userRole === 'asha' || userRole === 'supervisor') && (
        <Card className="glass-card soft-shadow border-pink-200/50 rounded-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-pink-800">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="gradient-text">Upcoming Reminders</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reminders.map((reminder) => (
              <div key={reminder.id} className="flex items-center justify-between p-4 bg-white/50 border border-pink-100 rounded-xl hover:bg-white/70 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${reminder.urgent ? 'bg-red-400 animate-pulse' : 'bg-green-400'}`}></div>
                  <div>
                    <p className="font-medium text-pink-900">{reminder.patient}</p>
                    <p className="text-sm text-pink-600">{reminder.type}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-2">
                  <Badge 
                    className={`${reminder.urgent 
                      ? 'bg-gradient-to-r from-red-400 to-red-500 text-white' 
                      : 'bg-gradient-to-r from-blue-400 to-blue-500 text-white'
                    } shadow-md`}
                  >
                    {reminder.due}
                  </Badge>
                  {reminder.urgent && <div className="w-2 h-2 bg-red-400 rounded-full animate-ping"></div>}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Recent Patients (from saved data) */}
      <Card className="glass-card border-pink-200/50 shadow-lg rounded-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-pink-800">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center">
              <Users className="h-5 w-5 text-white" />
            </div>
            <span className="gradient-text">Recent Patients</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {patients.length === 0 && (
            <p className="text-sm text-pink-600">No patients yet. Use "New Patient" to add one.</p>
          )}
          {patients.map((patient) => (
            <div key={patient.id} className="flex items-center justify-between p-4 bg-white/50 border border-pink-100 rounded-xl hover:bg-white/70 transition-all duration-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">{patient.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-medium text-pink-900">{patient.name}</p>
                  <p className="text-sm text-pink-600">{patient.lastVisit}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge 
                  className={`${patient.status === 'synced' 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white' 
                    : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                  } shadow-md`}
                >
                  {patient.status === 'synced' ? 'synced' : 'pending'}
                </Badge>
                {patient.status === 'pending' && <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Bottom Actions */}
      <div className="grid grid-cols-3 gap-6 pb-6">
        <Button 
          variant="outline" 
          className="pill-button h-14 flex items-center gap-3 border-pink-200 text-pink-700 hover:bg-pink-50 hover:border-pink-300 transition-all duration-200 bg-white/50"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="h-5 w-5" />
          Search Patients
        </Button>
        <Button 
          variant="outline" 
          className="h-14 flex items-center gap-3 border-pink-200 text-pink-700 hover:bg-pink-50 hover:border-pink-300 transition-all duration-200 rounded-xl bg-white/50"
          onClick={() => onNavigate('patients')}
        >
          <Users className="h-5 w-5" />
          View All Patients
        </Button>
        {userRole !== 'asha' && (
          <Button 
            variant="outline" 
            className="pill-button h-14 flex items-center gap-3 border-pink-200 text-pink-700 hover:bg-pink-50 hover:border-pink-300 transition-all duration-200 bg-white/50"
            onClick={() => onNavigate('patients')}
          >
            <BarChart3 className="h-5 w-5" />
            View Reports
          </Button>
        )}
      </div>

      {/* Search Patients Modal */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Search Patients</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Type a name (e.g., Sunita, Raj)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="space-y-2 max-h-64 overflow-auto">
              {filteredPatients.length === 0 && (
                <p className="text-sm text-pink-600">No patients found.</p>
              )}
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center justify-between p-3 bg-white/70 border border-pink-100 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-pink-900">{patient.name}</p>
                    <p className="text-xs text-pink-600">Last visit: {patient.lastVisit}</p>
                  </div>
                  <Badge className={`${patient.status === 'synced' 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white' 
                    : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'}`}
                  >
                    {patient.status === 'synced' ? 'synced' : 'pending'}
                  </Badge>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setSearchOpen(false)}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}