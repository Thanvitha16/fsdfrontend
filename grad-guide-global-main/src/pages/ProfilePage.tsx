import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface ProfileDetails {
  phone: string;
  location: string;
  headline: string;
  bio: string;
  website: string;
}

const emptyDetails: ProfileDetails = {
  phone: "",
  location: "",
  headline: "",
  bio: "",
  website: "",
};

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [details, setDetails] = useState<ProfileDetails>(emptyDetails);

  const roleLabel = useMemo(() => {
    if (!user) return "Unknown";
    if (user.role === "student") return "Student";
    if (user.role === "employer") return "Employer";
    if (user.role === "officer") return "Placement Officer";
    return "Administrator";
  }, [user]);

  useEffect(() => {
    if (!user) {
      return;
    }

    setName(user.name);
    setEmail(user.email);

    const saved = localStorage.getItem(`campus_profile_${user.id}`);
    if (!saved) {
      setDetails(emptyDetails);
      return;
    }

    try {
      const parsed = JSON.parse(saved) as Partial<ProfileDetails>;
      setDetails({
        phone: typeof parsed.phone === "string" ? parsed.phone : "",
        location: typeof parsed.location === "string" ? parsed.location : "",
        headline: typeof parsed.headline === "string" ? parsed.headline : "",
        bio: typeof parsed.bio === "string" ? parsed.bio : "",
        website: typeof parsed.website === "string" ? parsed.website : "",
      });
    } catch {
      setDetails(emptyDetails);
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const saveProfile = () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }

    updateProfile({ name: name.trim(), email: email.trim() });
    localStorage.setItem(`campus_profile_${user.id}`, JSON.stringify(details));
    toast.success("Profile updated successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Profile</h1>
          <p className="text-muted-foreground text-sm">Manage your account information</p>
        </div>
        <Badge variant="secondary" className="w-fit">{roleLabel}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-display">Basic Information</CardTitle>
          <CardDescription>These details are visible across your dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={details.phone}
              onChange={(event) => setDetails((current) => ({ ...current, phone: event.target.value }))}
              placeholder="Enter phone number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={details.location}
              onChange={(event) => setDetails((current) => ({ ...current, location: event.target.value }))}
              placeholder="City, State"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-display">Professional Details</CardTitle>
          <CardDescription>Add details that help recruiters and coordinators know you better.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="headline">Headline</Label>
            <Input
              id="headline"
              value={details.headline}
              onChange={(event) => setDetails((current) => ({ ...current, headline: event.target.value }))}
              placeholder="Example: Frontend Developer | React"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website / Portfolio</Label>
            <Input
              id="website"
              value={details.website}
              onChange={(event) => setDetails((current) => ({ ...current, website: event.target.value }))}
              placeholder="https://your-portfolio.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={details.bio}
              onChange={(event) => setDetails((current) => ({ ...current, bio: event.target.value }))}
              placeholder="Tell us about your goals, skills, and experience"
              rows={5}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={saveProfile}>Save Changes</Button>
      </div>
    </div>
  );
}

export default ProfilePage;
