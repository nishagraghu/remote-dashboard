import { Card, CardContent, CardHeader, CardTitle, CardDescription, Button, Avatar, AvatarFallback, AvatarImage, Input, Label, Textarea, Badge } from "@nishag619/glass-ui"
import { Settings, Mail, Shield, Calendar } from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Avatar className="h-20 w-20 ring-4 ring-[#4f8cff]/20">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <h3 className="text-xl font-bold">Alex Developer</h3>
              <p className="text-muted-foreground flex items-center gap-1">
                <Mail className="h-3 w-3" /> admin@glassui.dev
              </p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Shield className="h-3 w-3" /> Administrator
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Joined June 2024
                </Badge>
              </div>
            </div>
            <Button variant="outline" className="sm:ml-auto">
              <Settings className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your personal details here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="p-name">Full Name</Label>
              <Input id="p-name" defaultValue="Alex Developer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-email">Email</Label>
              <Input id="p-email" type="email" defaultValue="admin@glassui.dev" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-bio">Bio</Label>
              <Textarea id="p-bio" defaultValue="Full-stack developer passionate about building great user interfaces with modern design systems." />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Account Stats</CardTitle>
            <CardDescription>Your activity overview.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Projects</span>
              <span className="font-bold">12</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Components Used</span>
              <span className="font-bold">32</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Last Active</span>
              <span className="font-bold">Today</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-muted-foreground">Member Since</span>
              <span className="font-bold">June 2024</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
