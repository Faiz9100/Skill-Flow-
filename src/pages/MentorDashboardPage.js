import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Calendar as CalendarUI } from "../components/ui/calendar";
import { useNavigate } from "react-router-dom";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "../components/ui/dialog";
import {
    Calendar as CalendarIcon,
    Clock,
    Video,
    Users,
    DollarSign,
    Briefcase,
    Settings,
    LogOut,
    CheckCircle,
    MoreVertical
} from "lucide-react";
import { toast } from "sonner";


export function MentorDashboardPage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("schedule");
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [date, setDate] = useState(new Date());

    const sessions = [
        {
            id: 1,
            student: "Priya Kumar",
            topic: "React State Management",
            time: "4:00 PM - 4:30 PM",
            date: "Today",
            status: "Upcoming",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
        },
        {
            id: 2,
            student: "Arjun Singh",
            topic: "Backend API Design",
            time: "5:00 PM - 5:30 PM",
            date: "Today",
            status: "Pending",
            avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150"
        },
        {
            id: 3,
            student: "Sneha Gupta",
            topic: "Portfolio Review",
            time: "10:00 AM - 10:30 AM",
            date: "Tomorrow",
            status: "Confirmed",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
        }
    ];

    const stats = [
        { label: "Total Students", value: "24", icon: Users, color: "text-blue-500" },
        { label: "Hours Mentored", value: "148", icon: Clock, color: "text-purple-500" },
        { label: "Earnings", value: "₹45k", icon: DollarSign, color: "text-green-500" },
    ];

    const isSessionActive = (timeStr, dateStr) => {
        // Simplified check for demo purposes
        return true; 
    };

    return (
        <div className="mentor-dashboard-container">
            {/* Sidebar */}
            <div className="mentor-sidebar">
                <div className="sidebar-logo">
                    <div className="logo-icon-box">
                        <Briefcase className="logo-icon" />
                    </div>
                    <span className="logo-text">
                        Mentor<span className="logo-text-suffix">Flow</span>
                    </span>
                </div>

                <nav className="sidebar-nav">
                    <Button variant={activeTab === "schedule" ? "secondary" : "ghost"} className="nav-btn" onClick={() => setActiveTab("schedule")}>
                        <CalendarIcon className="nav-icon" /> Schedule
                    </Button>
                    <Button variant={activeTab === "students" ? "secondary" : "ghost"} className="nav-btn" onClick={() => setActiveTab("students")}>
                        <Users className="nav-icon" /> Students
                    </Button>
                    <Button variant={activeTab === "earnings" ? "secondary" : "ghost"} className="nav-btn" onClick={() => setActiveTab("earnings")}>
                        <DollarSign className="nav-icon" /> Earnings
                    </Button>
                    <Button variant={activeTab === "settings" ? "secondary" : "ghost"} className="nav-btn" onClick={() => setActiveTab("settings")}>
                        <Settings className="nav-icon" /> Settings
                    </Button>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-profile">
                        <Avatar>
                            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="user-name">John Doe</div>
                            <div className="user-role">Senior Mentor</div>
                        </div>
                    </div>
                    <Button variant="ghost" className="logout-btn" onClick={() => navigate("/")}>
                        <LogOut className="nav-icon" /> Log out
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="mentor-main">
                <div className="main-header">
                    <h1 className="page-title">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    </h1>
                    <p className="page-description">
                        {activeTab === 'schedule' && "Manage your upcoming sessions and availability."}
                        {activeTab === 'students' && "Track progress and mentorship for your students."}
                        {activeTab === 'earnings' && "Overview of your revenue and payouts."}
                        {activeTab === 'settings' && "Manage your profile and account settings."}
                    </p>
                </div>

                {/* Tab Content */}
                {activeTab === 'schedule' && (
                    <>
                        {/* Stats Grid */}
                        <div className="stats-grid">
                            {stats.map((stat, i) => (
                                <Card key={i} className="stat-card">
                                    <div className={`stat-icon-wrapper ${stat.color.replace('text', 'bg')}`}>
                                        <stat.icon className={`stat-icon ${stat.color}`} />
                                    </div>
                                    <div>
                                        <div className="stat-value">{stat.value}</div>
                                        <div className="stat-label">{stat.label}</div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        <div className="schedule-content-grid">
                            <div className="sessions-column">
                                <div className="sessions-header">
                                    <h2 className="text-xl font-semibold sessions-title">Upcoming Sessions</h2>
                                    <Button variant="outline" size="sm">View Calendar</Button>
                                </div>

                                {sessions.map(session => (
                                    <Card key={session.id} className="session-card">
                                        <Avatar className="session-avatar">
                                            <AvatarImage src={session.avatar} />
                                            <AvatarFallback>{session.student.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="session-details">
                                            <h3 className="session-student">{session.student}</h3>
                                            <p className="session-topic">{session.topic}</p>
                                            <div className="session-meta">
                                                <Clock className="meta-icon" /> {session.time} ({session.date})
                                            </div>
                                        </div>
                                        {session.status === "Upcoming" ? (
                                            <Button onClick={() => {
                                                if (isSessionActive(session.time, session.date)) {
                                                    navigate("/video-call");
                                                } else {
                                                    toast.error("Session hasn't started yet. Please wait for the scheduled time.");
                                                }
                                            }}>
                                                <Video className="w-4 h-4 mr-2" /> Join Call
                                            </Button>
                                        ) : (
                                            <Badge variant="secondary">{session.status}</Badge>
                                        )}
                                    </Card>
                                ))}
                            </div>

                            <div className="actions-column">
                                <Card className="quick-actions-card">
                                    <h3 className="font-semibold mb-4">Quick Actions</h3>
                                    <div className="actions-list">
                                        <Button className="action-btn" variant="outline" onClick={() => setIsCalendarOpen(true)}>Schedule Availability</Button>
                                        <Button className="action-btn" variant="outline" onClick={() => setActiveTab("students")}>Review Student Work</Button>
                                        <Button className="action-btn" variant="outline" onClick={() => setActiveTab("settings")}>Update Profile</Button>
                                    </div>
                                </Card>

                                <Card className="protip-card">
                                    <h3 className="font-semibold mb-2">Pro Tip</h3>
                                    <p className="protip-text">
                                        Engage with your students by sending them a prep note before the session.
                                    </p>
                                    <Button size="sm" variant="secondary" className="w-full" onClick={() => toast.success("Prep note sent to students!")}>Send Note</Button>
                                </Card>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'students' && (
                    <Card>
                        <div className="students-list-wrapper">
                            <h2 className="text-xl font-semibold mb-4">My Students</h2>
                            <div className="students-list">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="student-row">
                                        <div className="student-info">
                                            <Avatar>
                                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} />
                                                <AvatarFallback>S{i}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">Student Name {i}</div>
                                                <div className="student-course">Full Stack Development Course</div>
                                            </div>
                                        </div>
                                        <div className="student-actions">
                                            <div className="progress-info">
                                                <div className="text-sm font-medium">Progress</div>
                                                <div className="progress-value">{60 + i * 5}%</div>
                                            </div>
                                            <Button variant="outline" size="sm">View Profile</Button>
                                            <Button size="sm">Message</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                )}

                {activeTab === 'earnings' && (
                    <div className="space-y-8">
                        <div className="earnings-grid">
                            <Card className="earnings-card">
                                <h3 className="earnings-label">Total Earnings</h3>
                                <div className="earnings-value">₹45,250</div>
                                <div className="earnings-trend">
                                    <CheckCircle className="trend-icon" /> +12% from last month
                                </div>
                            </Card>
                            <Card className="earnings-card">
                                <h3 className="earnings-label">Pending Payout</h3>
                                <div className="earnings-value">₹8,500</div>
                                <div className="text-sm text-muted-foreground mt-2">Next payout: Feb 1st</div>
                            </Card>
                            <Card className="earnings-card">
                                <h3 className="earnings-label">Sessions Completed</h3>
                                <div className="earnings-value">148</div>
                                <div className="text-sm text-muted-foreground mt-2">Lifetime total</div>
                            </Card>
                        </div>

                        <Card className="earnings-card">
                            <h3 className="font-semibold mb-6">Recent Transactions</h3>
                            <div className="transactions-list">
                                {[
                                    { id: 1, desc: "Mentorship Session - Priya Kumar", date: "Jan 25, 2024", amount: "+ ₹1,500", status: "Completed" },
                                    { id: 2, desc: "Course Content Review", date: "Jan 23, 2024", amount: "+ ₹2,000", status: "Completed" },
                                    { id: 3, desc: "Mentorship Session - Arjun Singh", date: "Jan 22, 2024", amount: "+ ₹1,500", status: "Completed" },
                                ].map((tx) => (
                                    <div key={tx.id} className="transaction-row">
                                        <div className="flex items-center gap-4">
                                            <div className="transaction-icon-box">
                                                <DollarSign className="transaction-icon" />
                                            </div>
                                            <div>
                                                <div className="font-medium">{tx.desc}</div>
                                                <div className="text-xs text-muted-foreground">{tx.date}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="transaction-amount">{tx.amount}</div>
                                            <div className="text-xs text-muted-foreground">{tx.status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <Card className="max-w-2xl">
                        <div className="settings-container">
                            <h2 className="text-xl font-semibold">Mentor Profile Settings</h2>

                            <div className="space-y-2">
                                <label className="input-label">Display Name</label>
                                <input type="text" className="settings-input" defaultValue="John Doe" />
                            </div>

                            <div className="space-y-2">
                                <label className="input-label">Expertise (Comma separated)</label>
                                <input type="text" className="settings-input" defaultValue="React, NodeJS, Cloud Architecture" />
                            </div>

                            <div className="space-y-2">
                                <label className="input-label">Hourly Rate (₹)</label>
                                <input type="number" className="settings-input" defaultValue="1500" />
                            </div>

                            <div className="space-y-2">
                                <label className="input-label">Bio</label>
                                <textarea className="settings-input" style={{ minHeight: '100px' }} defaultValue="Senior Software Engineer with 8 years of experience building scalable web applications. Passionate about teaching and mentorship." />
                            </div>

                            <div className="pt-4">
                                <Button>Save Changes</Button>
                            </div>
                        </div>
                    </Card>
                )}
            </div>
            {/* Calendar Dialog */}
            <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Manage Availability</DialogTitle>
                    </DialogHeader>
                    <div className="calendar-wrapper">
                        <CalendarUI
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border shadow"
                        />
                    </div>
                    <div className="dialog-footer">
                        <Button variant="outline" onClick={() => setIsCalendarOpen(false)}>Cancel</Button>
                        <Button onClick={() => {
                            toast.success("Availability updated for " + date.toDateString());
                            setIsCalendarOpen(false);
                        }}>Save Availability</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
