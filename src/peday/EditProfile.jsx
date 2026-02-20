import React, { useState, useEffect } from "react";
import { Container, Card, CardBody, CardHeader, Label, Input, Button } from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../request";
import { URL } from "../api";

const STORAGE_KEYS = {
  PROFILE: "userProfile",
  SIDEBAR_LOGO: "customSidebarLogo",
};

const EditProfile = () => {
  const [profile, setProfile] = useState({
    username: "",
    name: "",
    email: "",
    phoneNumber: "",
  });
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const username = localStorage.getItem("username") || "";
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
    const savedProfile = saved ? JSON.parse(saved) : {};
    const customLogo = localStorage.getItem(STORAGE_KEYS.SIDEBAR_LOGO);
    setProfile({
      username: savedProfile.username ?? username,
      name: savedProfile.name ?? username,
      email: savedProfile.email ?? "",
      phoneNumber: savedProfile.phoneNumber ?? "",
    });
    if (customLogo) setLogoPreview(customLogo);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (PNG, JPG, etc.)");
      return;
    }
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = () => setLogoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);
    localStorage.removeItem(STORAGE_KEYS.SIDEBAR_LOGO);
    window.dispatchEvent(new CustomEvent("sidebarLogoUpdated"));
    toast.success("Logo removed");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
      if (profile.username) localStorage.setItem("username", profile.username);

      if (logoPreview) {
        localStorage.setItem(STORAGE_KEYS.SIDEBAR_LOGO, logoPreview);
        window.dispatchEvent(new CustomEvent("sidebarLogoUpdated"));
      }

      const userId = localStorage.getItem("userId");
      if (userId) {
        try {
          await axiosInstance.post(URL.EDIT_EMPLOYEE, {
            userId: parseInt(userId),
            userName: profile.username,
            name: profile.name,
            email: profile.email,
            phoneNumber: profile.phoneNumber,
          });
        } catch (apiErr) {
          console.warn("Backend update failed, profile saved locally:", apiErr);
        }
      }

      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error("Failed to update profile");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <Card>
        <CardHeader className="bg-primary text-white">
          <h5 className="mb-0">Edit Profile</h5>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <Label>Username</Label>
                <Input
                  type="text"
                  name="username"
                  value={profile.username}
                  onChange={handleChange}
                  placeholder="Username"
                />
              </div>
              <div className="col-md-6">
                <Label>Full Name</Label>
                <Input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Full name"
                />
              </div>
              <div className="col-md-6">
                <Label>Email</Label>
                <Input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
              </div>
              <div className="col-md-6">
                <Label>Phone Number</Label>
                <Input
                  type="text"
                  name="phoneNumber"
                  value={profile.phoneNumber}
                  onChange={handleChange}
                  placeholder="Phone number"
                />
              </div>

              <div className="col-12">
                <hr />
                <Label className="fw-bold">Sidebar Logo</Label>
                <p className="text-muted small mb-2">
                  Upload a custom logo to display in the sidebar header.
                </p>
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  {logoPreview && (
                    <div className="border rounded p-2 bg-light">
                      <img
                        src={logoPreview}
                        alt="Logo preview"
                        style={{ maxHeight: 60, maxWidth: 120, objectFit: "contain" }}
                      />
                    </div>
                  )}
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="w-auto"
                  />
                  {logoPreview && (
                    <Button type="button" color="danger" size="sm" outline onClick={handleRemoveLogo}>
                      Remove Logo
                    </Button>
                  )}
                </div>
              </div>

              <div className="col-12">
                <Button type="submit" color="primary" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </div>
          </form>
        </CardBody>
      </Card>
      <ToastContainer position="top-center" />
    </Container>
  );
};

export default EditProfile;
