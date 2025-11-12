import { calculateAge } from "@/lib/helpers/calculate-age";
import { EditProfileButton } from "./EditProfileButton";

export interface UserProfile {
  id: string;
  full_name: string;
  username: string;
  email: string;
  gender: "male" | "female" | "other";
  birthdate: string;
  bio: string;
  avatar_url: string;
  preferences: {
    age_range: { min: number; max: number };
    distance: number;
    gender_preference: ("male" | "female" | "other")[];
  };
  location_lat?: number;
  location_lng?: number;
  last_active: string;
  is_verified: boolean;
  is_online: boolean;
  created_at: string;
  updated_at: string;
}

export default function ProfileView({ profile }: { profile: UserProfile }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8 mt-35">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            My Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your profile and preferences
          </p>
        </header>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <img
                    src={profile.avatar_url || "/default-avatar.png"}
                    alt={profile.full_name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {profile.full_name}, {calculateAge(profile.birthdate)}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    @{profile.username}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Member since{" "}
                    {new Date(profile.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    About Me
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {profile.bio || "No bio added yet."}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Gender
                      </label>
                      <p className="text-gray-900 dark:text-white capitalize">
                        {profile.gender}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Birthday
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {new Date(profile.birthdate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Dating Preferences
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Age Range
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        {profile.preferences.age_range.min} -{" "}
                        {profile.preferences.age_range.max} years
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Distance
                      </label>
                      <p className="text-gray-900 dark:text-white">
                        Up to {profile.preferences.distance} km
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <EditProfileButton />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Account
              </h3>
              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                <span className="text-gray-900 dark:text-white">Username</span>
                <span className="text-gray-500 dark:text-gray-400">
                  @{profile.username}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
