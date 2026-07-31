import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminLogout, getCaseStudies, getSelectedWork } from "@/lib/case-studies-store";
import { useRequireAdmin, adminSignOut } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { BookOpen, Briefcase, LogOut, Plus } from "lucide-react";

const AdminDashboard = () => {
  const { loading, isAdmin } = useRequireAdmin();
  const navigate = useNavigate();

  useEffect(() => {
  }, [navigate]);

  const cs = getCaseStudies();
  const sw = getSelectedWork();
  const publishedCS = cs.filter((c) => c.status === "published").length;
  const draftCS = cs.filter((c) => c.status === "draft").length;
  const publishedSW = sw.filter((s) => s.status === "published").length;

  const handleLogout = async () => {
    await adminSignOut();
    navigate("/admin/login");
  };

  if (loading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-heading text-lg font-bold text-foreground">BTS Admin</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut size={14} className="mr-1" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Case Studies", value: cs.length },
            { label: "Published CS", value: publishedCS },
            { label: "Draft CS", value: draftCS },
            { label: "Selected Work", value: sw.length },
          ].map((s) => (
            <div key={s.label} className="p-4 rounded-lg border border-border bg-card">
              <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
              <p className="text-2xl font-heading font-bold text-foreground">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/admin/case-studies" className="p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors group">
            <BookOpen className="text-primary mb-3" size={24} />
            <h2 className="font-heading text-lg font-semibold text-foreground mb-1">Case Studies</h2>
            <p className="text-sm text-muted-foreground">Manage featured case studies — create, edit, publish, unpublish.</p>
            <span className="text-xs text-primary mt-2 inline-block opacity-0 group-hover:opacity-100 transition-opacity">Manage →</span>
          </Link>

          <Link to="/admin/selected-work" className="p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors group">
            <Briefcase className="text-primary mb-3" size={24} />
            <h2 className="font-heading text-lg font-semibold text-foreground mb-1">Selected Work</h2>
            <p className="text-sm text-muted-foreground">Manage portfolio highlights — create, edit, publish smaller engagement entries.</p>
            <span className="text-xs text-primary mt-2 inline-block opacity-0 group-hover:opacity-100 transition-opacity">Manage →</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
