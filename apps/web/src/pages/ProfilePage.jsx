import { AppLayout } from "../components/layout/AppLayout";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { AccountStats } from "../components/profile/AccountStats";
import { EditProfileForm } from "../components/profile/EditProfileForm";
import { ChangePasswordForm } from "../components/profile/ChangePasswordForm";
import { DangerZone } from "../components/profile/DangerZone";
import "./Profile.css";

export default function Profile() {
  return (
    <AppLayout>
      <div className="profile-container">
        <div className="profile-content">
          <ProfileHeader />
          <AccountStats />

          <div className="profile-forms-grid">
            <EditProfileForm />
            <ChangePasswordForm />
          </div>

          <DangerZone />
        </div>
      </div>
    </AppLayout>
  );
}