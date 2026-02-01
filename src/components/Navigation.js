import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Zap, LogOut, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ThemeToggler } from "./ThemeToggler";


export function Navigation({ onDashboardClick, onLoginClick }) {
  const navigate = useNavigate();
  const location = useLocation(); // To trigger re-render on route change if needed
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    // Sanitize: sometimes "null" string gets saved
    if (storedUser && storedUser !== "null" && storedUser !== "undefined") {
      setUser(storedUser);
    } else {
      setUser(null);
    }
  }, [location.pathname]); // Listen to pathname changes explicitly

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Learning Paths", href: "#learning" },
    { label: "Mentorship", href: "#mentorship" },
    { label: "Internships", href: "#internships" },
    { label: "Pricing", href: "#pricing" }
  ];

  const handleLoginClick = () => {
      if (onLoginClick) {
          onLoginClick();
      } else {
          navigate("/login");
      }
      setIsMenuOpen(false);
  };

  return <nav className="navbar">
    <div className="navbar-container">
      <div className="navbar-content">
        {/* Logo */}
        <div className="logo-container" onClick={() => { navigate("/"); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div className="logo-icon-wrapper">
            <Zap className="logo-icon" fill="currentColor" />
          </div>
          <span className="logo-text">
            SkillFlow AI
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="desktop-nav">
          {navItems.map((item) => <a
            key={item.label}
            href={item.href}
            className="nav-link"
          >
            {item.label}
          </a>)}

          <ThemeToggler />

          {user ? (
            <div className="user-actions">
              <Button onClick={() => navigate("/dashboard")} size="sm" variant="outline" className="dashboard-btn-desktop">
                Dashboard
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="user-avatar-btn">
                    <Avatar>
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user}`} />
                      <AvatarFallback>{user.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        student@example.com
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/learning")}>
                    My Learning
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Button onClick={handleLoginClick} size="sm" className="login-btn">
              Login
            </Button>
          )}
        </div>

        {
          /* Mobile Menu Button */
        }
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {
        /* Mobile Menu */
      }
      {isMenuOpen && <div className="mobile-menu">
        {navItems.map((item) => <a
          key={item.label}
          href={item.href}
          className="mobile-nav-link"
          onClick={() => setIsMenuOpen(false)}
        >
          {item.label}
        </a>)}
        <div className="pl-2 pt-2">
          <ThemeToggler />
        </div>
        {user ? (
          <>
            <div className="px-2 py-2 text-sm font-medium text-foreground border-t border-border mt-2 pt-4">
              Signed in as {user}
            </div>
            <Button onClick={() => { navigate("/dashboard"); setIsMenuOpen(false); }} className="w-full justify-start text-foreground" variant="ghost">
              Dashboard
            </Button>
            <Button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20" variant="ghost">
              Log out
            </Button>
          </>
        ) : (
          <Button onClick={handleLoginClick} className="w-full login-btn ml-2 mt-2" size="sm">
            Login
          </Button>
        )}
      </div>}
    </div>
  </nav>;
}
