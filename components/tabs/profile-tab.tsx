"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Star,
  Download,
} from "lucide-react";

interface ProfileTabProps {
  savedCount: number;
}

export function ProfileTab({ savedCount }: ProfileTabProps) {
  const menuItems = [
    {
      icon: <FileText className="w-5 h-5" />,
      label: "My Resume",
      badge: "Upload",
      description: "Upload and manage your resume",
    },
    {
      icon: <Bell className="w-5 h-5" />,
      label: "Job Alerts",
      badge: "3 Active",
      description: "Manage your job notifications",
    },
    {
      icon: <Star className="w-5 h-5" />,
      label: "Saved Jobs",
      badge: `${savedCount}`,
      description: "View your bookmarked jobs",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      label: "Privacy Settings",
      description: "Control your data and visibility",
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: "App Settings",
      description: "Notifications, theme, language",
    },
    {
      icon: <HelpCircle className="w-5 h-5" />,
      label: "Help & Support",
      description: "FAQs and contact support",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">Guest User</h2>
            <p className="text-sm text-muted-foreground">
              Sign in to sync your profile
            </p>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Button className="flex-1">Sign In</Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Create Account
          </Button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-primary">{savedCount}</p>
          <p className="text-xs text-muted-foreground">Saved</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-primary">0</p>
          <p className="text-xs text-muted-foreground">Applied</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-2xl font-bold text-primary">3</p>
          <p className="text-xs text-muted-foreground">Alerts</p>
        </Card>
      </div>

      {/* Install App Banner */}
      <Card className="p-4 bg-primary/10 border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Download className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Install NaukriHub App</p>
            <p className="text-xs text-muted-foreground">
              Add to home screen for quick access
            </p>
          </div>
          <Button size="sm">Install</Button>
        </div>
      </Card>

      {/* Menu Items */}
      <div className="space-y-2">
        {menuItems.map((item, index) => (
          <Card
            key={index}
            className="p-4 cursor-pointer hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{item.label}</p>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        ))}
      </div>

      {/* Sign Out */}
      <Button variant="outline" className="w-full text-destructive bg-transparent">
        <LogOut className="w-4 h-4 mr-2" />
        Sign Out
      </Button>

      {/* Footer */}
      <div className="text-center text-xs text-muted-foreground space-y-1 pb-4">
        <p>NaukriHub v1.0.0</p>
        <p>Jobs aggregated from top Indian job portals</p>
        <div className="flex justify-center gap-4 pt-2">
          <span className="cursor-pointer hover:text-foreground">Privacy</span>
          <span className="cursor-pointer hover:text-foreground">Terms</span>
          <span className="cursor-pointer hover:text-foreground">Contact</span>
        </div>
      </div>
    </div>
  );
}
