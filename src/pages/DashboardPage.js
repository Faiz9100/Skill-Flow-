import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { DashboardDemo } from "../components/DashboardDemo";
import { toast } from "sonner";

export function DashboardPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state?.user;

    useEffect(() => {
        // Fallback to localStorage if state is missing (e.g. on refresh)
        const storedUser = localStorage.getItem("user");

        if (!user && !storedUser) {
            toast.error("Please login to access the dashboard");
            navigate("/login");
        }
    }, [user, navigate]);

    // Use passed user or stored user
    const activeUser = user || localStorage.getItem("user");

    if (!activeUser) return null;

    return (
        <DashboardDemo
            onBack={() => navigate("/")}
            userName={activeUser}
        />
    );
}
