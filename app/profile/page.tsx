import { getCurrentUserProfile } from "@/lib/actions/profile";
import ProfileView from "./ProfileView";

export default async function ProfilePage() {
  const profile = await getCurrentUserProfile();

  if (!profile) {
    // Let Next.js trigger error.tsx
    throw new Error("Unable to load your profile. Please try again.");
  }

  return <ProfileView profile={profile} />;
}
