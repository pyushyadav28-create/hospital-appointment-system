import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaEnvelope,
  FaHeartbeat,
  FaLock,
  FaMapMarkerAlt,
  FaPhone,
  FaSave,
  FaUserCircle,
} from "react-icons/fa";
import api from "../services/api";
import "../styles/patientProfile.css";

function PatientProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    phone: "",
    date_of_birth: "",
    gender: "",
    address: "",
    emergency_contact: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/patient/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const patientProfile = response.data.profile;

        setProfile({
          full_name: patientProfile.full_name || "",
          email: patientProfile.email || "",
          phone: patientProfile.phone || "",
          date_of_birth: patientProfile.date_of_birth
            ? patientProfile.date_of_birth.split("T")[0]
            : "",
          gender: patientProfile.gender || "",
          address: patientProfile.address || "",
          emergency_contact:
            patientProfile.emergency_contact || "",
        });
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Unable to load your profile."
        );
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswordData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const updateProfile = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("token");

    try {
      setSavingProfile(true);
      setMessage("");

      const response = await api.put(
        "/patient/profile",
        {
          full_name: profile.full_name,
          phone: profile.phone || null,
          date_of_birth: profile.date_of_birth || null,
          gender: profile.gender || null,
          address: profile.address || null,
          emergency_contact:
            profile.emergency_contact || null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const storedUser =
        JSON.parse(localStorage.getItem("user")) || {};

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          full_name: profile.full_name,
        })
      );

      setMessage(response.data.message);
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to update your profile."
      );
      setMessageType("error");
    } finally {
      setSavingProfile(false);
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      setMessage("Please complete all password fields.");
      setMessageType("error");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setMessage(
        "New password must contain at least 8 characters."
      );
      setMessageType("error");
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      setMessage("New passwords do not match.");
      setMessageType("error");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      setSavingPassword(true);
      setMessage("");

      const response = await api.put(
        "/patient/change-password",
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message);
      setMessageType("success");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to change your password."
      );
      setMessageType("error");
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="patient-profile-loading">
        <FaUserCircle />
        <h2>Loading profile...</h2>
      </div>
    );
  }

  return (
    <main className="patient-profile-page">
      <header className="patient-profile-header">
        <div className="container">
          <button
            className="patient-profile-back"
            onClick={() => navigate("/patient-dashboard")}
          >
            <FaArrowLeft />
            Back to dashboard
          </button>

          <div className="patient-profile-heading">
            <FaHeartbeat />
            <div>
              <span>Patient account</span>
              <h1>Manage your profile</h1>
              <p>
                Keep your personal and contact information up to date.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="patient-profile-content">
        <div className="container">
          {message && (
            <div
              className={
                messageType === "success"
                  ? "patient-profile-message success"
                  : "patient-profile-message error"
              }
            >
              {message}
            </div>
          )}

          <div className="patient-profile-grid">
            <aside className="patient-summary-card">
              <FaUserCircle />

              <h2>{profile.full_name || "Patient"}</h2>
              <p>{profile.email}</p>

              <div>
                <span>Account type</span>
                <strong>Patient</strong>
              </div>
            </aside>

            <div className="patient-profile-forms">
              <form
                className="patient-profile-card"
                onSubmit={updateProfile}
              >
                <div className="patient-profile-card-heading">
                  <h2>Personal information</h2>
                  <p>Edit your profile details below.</p>
                </div>

                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="full_name">
                      Full name
                    </label>

                    <div className="patient-profile-input">
                      <FaUserCircle />
                      <input
                        id="full_name"
                        name="full_name"
                        type="text"
                        value={profile.full_name}
                        onChange={handleProfileChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="email">
                      Email address
                    </label>

                    <div className="patient-profile-input disabled">
                      <FaEnvelope />
                      <input
                        id="email"
                        type="email"
                        value={profile.email}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="phone">
                      Phone number
                    </label>

                    <div className="patient-profile-input">
                      <FaPhone />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={profile.phone}
                        onChange={handleProfileChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label"
                      htmlFor="date_of_birth"
                    >
                      Date of birth
                    </label>

                    <div className="patient-profile-input">
                      <FaCalendarAlt />
                      <input
                        id="date_of_birth"
                        name="date_of_birth"
                        type="date"
                        value={profile.date_of_birth}
                        onChange={handleProfileChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="gender">
                      Gender
                    </label>

                    <select
                      id="gender"
                      name="gender"
                      value={profile.gender}
                      onChange={handleProfileChange}
                      className="patient-profile-select"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label"
                      htmlFor="emergency_contact"
                    >
                      Emergency contact
                    </label>

                    <div className="patient-profile-input">
                      <FaPhone />
                      <input
                        id="emergency_contact"
                        name="emergency_contact"
                        type="tel"
                        value={profile.emergency_contact}
                        onChange={handleProfileChange}
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="address">
                      Address
                    </label>

                    <div className="patient-profile-input">
                      <FaMapMarkerAlt />
                      <input
                        id="address"
                        name="address"
                        type="text"
                        value={profile.address}
                        onChange={handleProfileChange}
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn btn-primary patient-profile-submit"
                      type="submit"
                      disabled={savingProfile}
                    >
                      <FaSave className="me-2" />
                      {savingProfile
                        ? "Saving changes..."
                        : "Save Profile"}
                    </button>
                  </div>
                </div>
              </form>

              <form
                className="patient-profile-card"
                onSubmit={changePassword}
              >
                <div className="patient-profile-card-heading">
                  <h2>Change password</h2>
                  <p>
                    Use at least eight characters for your new password.
                  </p>
                </div>

                <div className="row g-4">
                  <div className="col-12">
                    <label
                      className="form-label"
                      htmlFor="currentPassword"
                    >
                      Current password
                    </label>

                    <div className="patient-profile-input">
                      <FaLock />
                      <input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label"
                      htmlFor="newPassword"
                    >
                      New password
                    </label>

                    <div className="patient-profile-input">
                      <FaLock />
                      <input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label"
                      htmlFor="confirmPassword"
                    >
                      Confirm new password
                    </label>

                    <div className="patient-profile-input">
                      <FaLock />
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <button
                      className="btn btn-dark patient-profile-submit"
                      type="submit"
                      disabled={savingPassword}
                    >
                      <FaLock className="me-2" />
                      {savingPassword
                        ? "Changing password..."
                        : "Change Password"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PatientProfile;