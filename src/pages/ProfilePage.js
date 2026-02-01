import { Button } from "../components/ui/button";
import { useState, useEffect } from "react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ArrowLeft, MapPin, Briefcase, Link as LinkIcon, Calendar, Trophy, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "../components/Navigation";


export function ProfilePage() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem('accessToken');
            const userName = localStorage.getItem('user'); // LoginModal stores 'user', not 'user_name'
            
            try {
                const res = await fetch('http://localhost:8000/api/auth/profile/', {
                    headers: {
                        'Authorization': token ? `Bearer ${token}` : undefined
                    }
                });
                
                if (!res.ok) throw new Error("Failed to fetch profile");
                
                const data = await res.json();
                console.log("Profile Page Data:", data);
                
                // Transform backend data to match UI structure
                setUser({
                    name: (data.user?.first_name ? `${data.user.first_name} ${data.user.last_name || ''}`.trim() : data.user?.username) || userName || "Learner",
                    role: data.role || "Aspiring Developer",
                    location: "Bangalore, India", // Static for now, or add to model
                    joined: new Date(data.user?.date_joined).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) || "January 2025",
                    website: `${data.user?.username?.replace(' ', '').toLowerCase()}.dev` || "developer.dev",
                    bio: data.bio || "Passionate about learning and building amazing things with technology.",
                    avatar: data.avatar_url,
                    skills: ["React", "JavaScript", "Python", "Django", "CSS"], // Could be dynamic later
                    stats: {
                        projects: 12, // Placeholder or calculate from somewhere
                        courses: data.courses_completed,
                        xp: data.xp
                    }
                });
            } catch (error) {
                console.error("Profile Error:", error);
                // Fallback to local storage name if fetch fails
                setUser({
                    name: userName || "Guest User",
                    role: "Student",
                    location: "Unknown",
                    joined: "Recently",
                    website: "example.com",
                    bio: "Ready to start learning.",
                    avatar: null,
                    skills: [],
                    stats: { projects: 0, courses: 0, xp: 0 }
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div className="p-8 text-white">Loading profile...</div>;
    if (!user) return <div className="p-8 text-white">Profile not found.</div>;

    return (
        <div className="profile-page-container">
            <Navigation />
            <div className="profile-content">
                <Button variant="ghost" className="back-to-dashboard-btn" onClick={() => navigate("/dashboard")}>
                    <div className="back-btn-inner">
                        <ArrowLeft className="back-icon" /> Back to Dashboard
                    </div>
                </Button>

                <Card className="profile-card">
                    <div className="profile-header-bg"></div>
                    <div className="profile-body">
                        <div className="profile-main-info">
                            <Avatar className="profile-avatar">
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback>PK</AvatarFallback>
                            </Avatar>
                            <Button variant="outline" onClick={() => navigate("/settings")}>Edit Profile</Button>
                        </div>

                        <div className="profile-details-stack">
                            <div className="user-identity">
                                <h1 className="user-name">{user.name}</h1>
                                <p className="user-role">{user.role}</p>
                            </div>

                            <div className="user-meta-info">
                                <div className="meta-item">
                                    <MapPin className="meta-icon" /> {user.location}
                                </div>
                                <div className="meta-item">
                                    <LinkIcon className="meta-icon" /> {user.website}
                                </div>
                                <div className="meta-item">
                                    <Calendar className="meta-icon" /> Joined {user.joined}
                                </div>
                            </div>

                            <div className="bio-section">
                                <p className="bio-text">{user.bio}</p>
                            </div>

                            <div className="stats-grid-profile">
                                <div className="stat-box orange">
                                    <Trophy className="stat-icon-profile orange" />
                                    <span className="stat-value-profile">{user.stats.xp}</span>
                                    <span className="stat-label-profile">Total XP</span>
                                </div>
                                <div className="stat-box blue">
                                    <Briefcase className="stat-icon-profile blue" />
                                    <span className="stat-value-profile">{user.stats.projects}</span>
                                    <span className="stat-label-profile">Projects</span>
                                </div>
                                <div className="stat-box purple">
                                    <Star className="stat-icon-profile purple" />
                                    <span className="stat-value-profile">{user.stats.courses}</span>
                                    <span className="stat-label-profile">Courses Completed</span>
                                </div>
                            </div>

                            <div className="skills-section">
                                <h3 className="skills-title">Skills</h3>
                                <div className="skills-list">
                                    {user.skills.map(skill => (
                                        <Badge key={skill} variant="secondary">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
