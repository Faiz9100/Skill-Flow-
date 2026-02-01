import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { ArrowLeft, Save, User, Mail, Briefcase, MapPin, Globe } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Navigation } from "../components/Navigation";


export function SettingsPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "Priya Kumar",
        email: "priya@example.com",
        role: "Full Stack Developer",
        location: "Bangalore, India",
        bio: "Passionate developer loving React and Node.js.",
        website: "https://priya.dev"
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API save
        setTimeout(() => {
            setLoading(false);
            toast.success("Profile updated successfully!");
            // In a real app, update context/localStorage here
        }, 1000);
    };

    return (
        <div className="settings-page-container">
            <Navigation />
            <div className="settings-content">
                <Button variant="ghost" className="settings-back-btn" onClick={() => navigate("/dashboard")}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                </Button>

                <h1 className="settings-page-title">Account Settings</h1>

                <div className="settings-grid">
                    <Card className="settings-card">
                        <h2 className="settings-section-title">Personal Information</h2>
                        <form onSubmit={handleSubmit} className="settings-form">
                            <div className="form-grid-2-col">
                                <div className="form-field">
                                    <Label htmlFor="name">Full Name</Label>
                                    <div className="input-with-icon-wrapper">
                                        <User className="field-icon" />
                                        <Input id="name" name="name" value={formData.name} onChange={handleChange} className="settings-input" />
                                    </div>
                                </div>
                                <div className="form-field">
                                    <Label htmlFor="email">Email</Label>
                                    <div className="input-with-icon-wrapper">
                                        <Mail className="field-icon" />
                                        <Input id="email" name="email" value={formData.email} onChange={handleChange} className="settings-input" />
                                    </div>
                                </div>
                            </div>

                            <div className="form-grid-2-col">
                                <div className="form-field">
                                    <Label htmlFor="role">Job Title</Label>
                                    <div className="input-with-icon-wrapper">
                                        <Briefcase className="field-icon" />
                                        <Input id="role" name="role" value={formData.role} onChange={handleChange} className="settings-input" />
                                    </div>
                                </div>
                                <div className="form-field">
                                    <Label htmlFor="location">Location</Label>
                                    <div className="input-with-icon-wrapper">
                                        <MapPin className="field-icon" />
                                        <Input id="location" name="location" value={formData.location} onChange={handleChange} className="settings-input" />
                                    </div>
                                </div>
                            </div>

                            <div className="form-field">
                                <Label htmlFor="website">Website / Portfolio</Label>
                                <div className="input-with-icon-wrapper">
                                    <Globe className="field-icon" />
                                    <Input id="website" name="website" value={formData.website} onChange={handleChange} className="settings-input" />
                                </div>
                            </div>

                            <div className="form-field">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea id="bio" name="bio" value={formData.bio} onChange={handleChange} rows={4} />
                            </div>

                            {/* <div className="settings-section-divider">
                                <h3 className="subsection-title">AI Configuration</h3>
                                <div className="form-field">
                                    <Label htmlFor="grokKey">Grok API Key</Label>
                                    <div className="input-with-icon-wrapper">
                                        <span className="setting-helper-text">key-</span>
                                        <Input
                                            id="grokKey"
                                            placeholder="Enter your xAI Grok API Key"
                                            className="settings-input-mono"
                                            type="password"
                                            onChange={(e) => localStorage.setItem("grok_api_key", e.target.value)}
                                            defaultValue={localStorage.getItem("grok_api_key") || ""}
                                        />
                                    </div>
                                    <p className="helper-note">Key is stored locally in your browser.</p>
                                </div>
                            </div> */}

                            <div className="form-actions">
                                <Button type="submit" disabled={loading}>
                                    {loading ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
