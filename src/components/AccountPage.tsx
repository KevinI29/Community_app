import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Store, ArrowLeft, User, Mail, Phone, MapPin, Bell, Lock, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

interface AccountPageProps {
  onBack?: () => void;
  onLogout?: () => void;
}

export function AccountPage({ onBack, onLogout }: AccountPageProps) {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      alert('Logging out...');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white sticky top-0 z-10 shadow-sm border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                size="icon" 
                variant="ghost"
                className="rounded-full w-9 h-9 text-gray-700 hover:bg-gray-100"
                onClick={onBack}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-xl text-gray-900">Account</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pt-4 pb-8 space-y-4">
        {/* Profile Card */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-4 rounded-full">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg">John Doe</CardTitle>
                <CardDescription>john.doe@example.com</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Button variant="outline" className="w-full" size="sm">
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-gray-900">john.doe@example.com</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-gray-900">+1 (555) 123-4567</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-gray-900">Electronic City, Phase 1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings & Preferences */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Settings & Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0 pt-0">
            <button className="w-full flex items-center justify-between py-3 text-sm hover:bg-gray-50 -mx-6 px-6 transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900">Notifications</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <Separator />
            <button className="w-full flex items-center justify-between py-3 text-sm hover:bg-gray-50 -mx-6 px-6 transition-colors">
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900">Privacy & Security</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <Separator />
            <button className="w-full flex items-center justify-between py-3 text-sm hover:bg-gray-50 -mx-6 px-6 transition-colors">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900">Help & Support</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Card className="border-gray-200 shadow-sm">
          <CardContent className="pt-6 pb-6">
            <Button 
              variant="outline" 
              className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 hover:border-red-300"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </CardContent>
        </Card>

        {/* App Version */}
        <div className="text-center text-xs text-gray-500 pt-2">
          Community Directory App v1.0.0
        </div>
      </main>
    </div>
  );
}
