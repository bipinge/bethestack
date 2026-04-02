import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminLogin } from "@/lib/case-studies-store";
import { Lock } from "lucide-react";
import logo from "@/assets/bts-logo.jpg";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(username, password)) {
      navigate("/admin");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src={logo} alt="Beyond the Stack" className="h-16 w-auto mx-auto mb-4 rounded-lg" />
          <h1 className="font-heading text-2xl font-bold text-foreground">Admin Access</h1>
          <p className="text-sm text-muted-foreground mt-1">Beyond the Stack — Content Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-lg border border-border bg-card">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Username</label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" className="bg-background border-border" required />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-background border-border" required />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button variant="hero" className="w-full" type="submit">
            <Lock size={14} className="mr-1" /> Sign In
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Credentials: <strong className="text-foreground">admin</strong> / <strong className="text-foreground">BTS@2025!</strong>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
