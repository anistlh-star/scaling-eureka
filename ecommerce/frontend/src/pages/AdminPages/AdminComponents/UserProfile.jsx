// ecommerce/frontend/src/pages/AdminPages/AdminComponents/UserProfile.jsx

import { Card } from "primereact/card";
import { Avatar } from "primereact/avatar";
import "../../../../styles/pages/AdminPages/AdminComponents/UserProfile.css"; // ← Import CSS here!

export default function UserProfile() {
  // Dummy data
  const profile = {
    name: "John Doe",
    email: "john.doe@example.com",
    dateOfBirth: "1990-05-15",
    gender: "Male",
    image: null, // No image → shows initials
  };

  const formatDOB = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="profile-page">
      {/* Cover Background */}
      <div className="profile-cover"></div>

      {/* Profile Card */}
      <div className="profile-container">
        <Card className="profile-card">
          <div className="profile-content">
            {/* Avatar */}
            <Avatar
              label={profile.name.split(" ").map(n => n[0]).join("").toUpperCase()}
              image={profile.image}
              size="xlarge"
              shape="circle"
              className="profile-avatar"
            />

            {/* Name */}
            <h1 className="profile-name">{profile.name}</h1>

            {/* Details */}
            <div className="profile-details">
              <div className="profile-detail-row">
                <i className="pi pi-envelope profile-icon"></i>
                <div>
                  <p className="profile-label">Email</p>
                  <p className="profile-value">{profile.email}</p>
                </div>
              </div>

              <div className="profile-detail-row">
                <i className="pi pi-calendar profile-icon"></i>
                <div>
                  <p className="profile-label">Date of Birth</p>
                  <p className="profile-value">{formatDOB(profile.dateOfBirth)}</p>
                </div>
              </div>

              <div className="profile-detail-row">
                <i className="pi pi-user profile-icon"></i>
                <div>
                  <p className="profile-label">Gender</p>
                  <p className="profile-value">{profile.gender}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}