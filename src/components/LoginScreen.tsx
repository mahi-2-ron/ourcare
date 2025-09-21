import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { UserCheck, Shield, Users, Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { Logo } from './Logo';
import { BrandStepper } from './BrandStepper';

interface LoginScreenProps {
  onLogin: (role: 'asha' | 'phc' | 'supervisor') => void;
}

interface User {
  id: string;
  username: string;
  password: string;
  role: 'asha' | 'phc' | 'supervisor';
  createdAt: string;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'asha' | 'phc' | 'supervisor'>('asha');
  const [error, setError] = useState<string | null>(null);

  // Supervisor management states
  const [showSupervisorPanel, setShowSupervisorPanel] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<'asha' | 'phc' | 'supervisor'>('asha');
  const [showPassword, setShowPassword] = useState(false);

  // Supervisor authentication state
  const [supervisorAuthenticated, setSupervisorAuthenticated] = useState(false);
  const [supervisorPassword, setSupervisorPassword] = useState('');
  const [showSupervisorAuth, setShowSupervisorAuth] = useState(false);

  // Load users from localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('app_users');
    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch (error) {
        console.error('Failed to parse saved users:', error);
        setUsers([]);
      }
    } else {
      // Initialize with default users
      const defaultUsers: User[] = [
        {
          id: '1',
          username: 'supervisor',
          password: 'Pass@123',
          role: 'supervisor',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          username: 'asha',
          password: 'Pass@123',
          role: 'asha',
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          username: 'phc',
          password: 'Pass@123',
          role: 'phc',
          createdAt: new Date().toISOString()
        }
      ];
      setUsers(defaultUsers);
      localStorage.setItem('app_users', JSON.stringify(defaultUsers));
    }
  }, []);

  const handleSupervisorAuth = () => {
    const supervisorUser = users.find(u => u.role === 'supervisor');
    if (supervisorUser && supervisorPassword === supervisorUser.password) {
      setSupervisorAuthenticated(true);
      setShowSupervisorAuth(false);
      setError(null);
    } else {
      setError('Invalid supervisor password. Please try again.');
    }
  };

  const handleSupervisorLogout = () => {
    setSupervisorAuthenticated(false);
    setSupervisorPassword('');
    setShowSupervisorPanel(false);
  };

  const handleLogin = () => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setError(null);
      onLogin(user.role);
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  const handleCreateUser = () => {
    if (!newUsername.trim() || !newPassword.trim()) {
      setError('Please fill in both username and password.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (users.some(u => u.username === newUsername.trim())) {
      setError('Username already exists. Please choose a different username.');
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username: newUsername.trim(),
      password: newPassword,
      role: newRole,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('app_users', JSON.stringify(updatedUsers));

    // Clear form
    setNewUsername('');
    setNewPassword('');
    setNewRole('asha');
    setError(null);
  };

  const handleDeleteUser = (userId: string) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('app_users', JSON.stringify(updatedUsers));
  };

  const roleIcons = {
    asha: UserCheck,
    phc: Shield,
    supervisor: Users
  };

  const RoleIcon = roleIcons[selectedRole];

  // Show supervisor panel if supervisor is selected
  if (selectedRole === 'supervisor' && showSupervisorPanel) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>

        <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
          <Card className="w-full max-w-4xl glass-card shadow-2xl border-pink-200/50">
            <CardHeader className="text-center space-y-6">
            <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSupervisorPanel(false)}
                  className="pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
                >
                  ← Back to Login
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSupervisorLogout}
                  className="h-10 border-red-200 text-red-700 hover:bg-red-50 transition-all duration-200"
                >
                  Logout Supervisor
                </Button>
                <div className="mx-auto relative flex items-center justify-center">
                  <Logo size={48} />
                </div>
              </div>
              <div className="space-y-2">
                <CardTitle className="text-2xl text-pink-800 flex items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  Supervisor User Management
                </CardTitle>
                <CardDescription className="text-pink-700">
                  Manage user accounts and permissions
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Create New User */}
              <Card className="border-pink-200/50 bg-white/60">
                <CardHeader>
                  <CardTitle className="text-pink-800 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New User
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="newUsername" className="text-pink-800 font-medium">Username</Label>
                      <Input
                        id="newUsername"
                        placeholder="Enter username"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-pink-800 font-medium">Password</Label>
                      <div className="relative">
                        <Input
                          id="newPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter password (min 6 characters)"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-2 h-8 w-8 p-0"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {newPassword && newPassword.length < 6 && (
                        <p className="text-xs text-amber-600">Password must be at least 6 characters</p>
                      )}
                      {newPassword && newPassword.length >= 6 && (
                        <p className="text-xs text-green-600">✓ Password meets minimum requirements</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newRole" className="text-pink-800 font-medium">Role</Label>
                      <Select value={newRole} onValueChange={(value: 'asha' | 'phc' | 'supervisor') => setNewRole(value)}>
                        <SelectTrigger className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 transition-all duration-200 rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asha">ASHA Worker</SelectItem>
                          <SelectItem value="phc">PHC Nurse/Doctor</SelectItem>
                          <SelectItem value="supervisor">Supervisor/ANM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button
                    className="w-full h-12 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 pill-button"
                    onClick={handleCreateUser}
                    disabled={!newUsername.trim() || !newPassword.trim() || newPassword.length < 6}
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Create User
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Users */}
              <Card className="border-pink-200/50 bg-white/60">
                <CardHeader>
                  <CardTitle className="text-pink-800 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Existing Users ({users.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {users.map((user) => {
                      const UserIcon = roleIcons[user.role];
                      return (
                        <div key={user.id} className="flex items-center justify-between p-4 bg-white/80 border border-pink-100 rounded-xl hover:bg-white/90 transition-all duration-200">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                              <UserIcon className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <div className="font-medium text-pink-900">{user.username}</div>
                              <div className="text-sm text-pink-600 capitalize">{user.role} • Created {new Date(user.createdAt).toLocaleDateString()}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 px-3 text-xs"
                              onClick={() => {
                                navigator.clipboard.writeText(`Username: ${user.username}\nPassword: ${user.password}\nRole: ${user.role}`);
                              }}
                            >
                              Copy Credentials
                            </Button>
                            {user.role !== 'supervisor' && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {error && (
                <div className="text-center p-3 bg-rose-50 rounded-lg border border-rose-200">
                  <p className="text-sm text-rose-700">{error}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Footer Attribution */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
          <div className="text-center bg-white/95 backdrop-blur-md px-8 py-4 rounded-2xl border-2 border-pink-300 shadow-xl">
            <p className="text-lg text-pink-800 font-bold">
              Made with ❤️ by{' '}
              <a
                href="https://www.linkedin.com/in/mahesh-r-madiwalar-9a468b345?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-900 font-black hover:text-pink-700 transition-all duration-200 underline decoration-4 underline-pink-500 hover:decoration-pink-700 hover:scale-105 inline-block"
                title="Opens in new tab"
              >
                code_bloodie ↗
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md glass-card shadow-2xl border-pink-200/50">
          <CardHeader className="text-center space-y-6">
            <div className="mx-auto relative flex items-center justify-center">
              <Logo size={72} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center px-4">
                <BrandStepper labels={["ನಮ್ಮ ಆರೈಕೆ", "Our Care", "हमारी देखभाल"]} intervalSec={2.5} transitionMs={400} />
              </div>
              <CardDescription className="text-pink-700">
                Offline-first health records for ASHA & PHC workers
              </CardDescription>
            </div>
          </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="role" className="text-pink-800 font-medium">Select Your Role</Label>
            <Select value={selectedRole} onValueChange={(value: 'asha' | 'phc' | 'supervisor') => {
              setSelectedRole(value);
              // Reset supervisor auth when role changes
              if (value !== 'supervisor') {
                setSupervisorAuthenticated(false);
                setSupervisorPassword('');
                setShowSupervisorAuth(false);
              }
            }}>
              <SelectTrigger className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 transition-all duration-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asha">ASHA Worker</SelectItem>
                <SelectItem value="phc">PHC Nurse/Doctor</SelectItem>
                <SelectItem value="supervisor">Supervisor/ANM</SelectItem>
              </SelectContent>
            </Select>
            {selectedRole === 'supervisor' && !showSupervisorAuth && (
              <div className="space-y-3 pt-2 border-t border-pink-200">
                <div className="text-center">
                  <p className="text-sm text-pink-700 mb-3">
                    🔐 For security, please verify your supervisor password to manage users
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSupervisorAuth(true)}
                    className="pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Verify Supervisor Access
                  </Button>
                </div>
              </div>
            )}

            {selectedRole === 'supervisor' && showSupervisorAuth && !supervisorAuthenticated && (
              <div className="space-y-3 pt-2 border-t border-pink-200">
                <div className="text-center">
                  <h4 className="font-medium text-pink-800 mb-3">Supervisor Verification Required</h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="supervisorPassword" className="text-pink-800 font-medium">
                        Enter Supervisor Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="supervisorPassword"
                          type="password"
                          placeholder="Enter supervisor password"
                          value={supervisorPassword}
                          onChange={(e) => setSupervisorPassword(e.target.value)}
                          className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setShowSupervisorAuth(false);
                          setSupervisorPassword('');
                        }}
                        className="flex-1 pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50"
                      >
                        Cancel
                      </Button>
                      <Button
                        className="flex-1 h-10 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 pill-button"
                        onClick={handleSupervisorAuth}
                        disabled={!supervisorPassword.trim()}
                      >
                        Verify & Access
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedRole === 'supervisor' && supervisorAuthenticated && (
              <div className="space-y-3 pt-2 border-t border-green-200">
                <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      Supervisor Access Verified ✓
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSupervisorLogout}
                    className="h-8 px-3 text-xs text-green-700 border-green-300 hover:bg-green-100"
                  >
                    Logout
                  </Button>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSupervisorPanel(true)}
                  className="w-full pill-button h-10 border-pink-200 text-pink-700 hover:bg-pink-50 transition-all duration-200 bg-white/70"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Manage Users
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <Label htmlFor="username" className="text-pink-800 font-medium">Username</Label>
            <Input
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="password" className="text-pink-800 font-medium">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 border-pink-200 bg-white/70 hover:bg-white/90 focus:bg-white transition-all duration-200"
            />
          </div>

          <Button
            className="w-full h-12 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 pill-button"
            onClick={handleLogin}
            disabled={!username || !password}
          >
            Login to ನಮ್ಮ ಆರೈಕೆ
          </Button>
          {error && (
            <div className="text-center p-3 bg-rose-50 rounded-lg border border-rose-200">
              <p className="text-sm text-rose-700">{error}</p>
            </div>
          )}
        </CardContent>
        </Card>
      </div>

      {/* Footer Attribution */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="text-center bg-white/95 backdrop-blur-md px-8 py-4 rounded-2xl border-2 border-pink-300 shadow-xl">
          <p className="text-lg text-pink-800 font-bold">
            Made with ❤️ by{' '}
            <a
              href="https://www.linkedin.com/in/mahesh-r-madiwalar-9a468b345?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-900 font-black hover:text-pink-700 transition-all duration-200 underline decoration-4 underline-pink-500 hover:decoration-pink-700 hover:scale-105 inline-block"
              title="Opens in new tab"
            >
              code_bloodie ↗
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}