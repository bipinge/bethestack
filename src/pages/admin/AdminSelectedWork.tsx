import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSelectedWork, deleteSelectedWork, saveSelectedWork, type SelectedWork } from "@/lib/case-studies-store";
import { useRequireAdmin, adminSignOut } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";

const AdminSelectedWork = () => {
  const { loading, isAdmin } = useRequireAdmin();
  const navigate = useNavigate();
  const [items, setItems] = useState<SelectedWork[]>([]);

  useEffect(() => {
    setItems(getSelectedWork());
  }, [navigate]);

  const refresh = () => setItems(getSelectedWork());

  const handleDelete = (id: string) => {
    if (confirm("Delete this item?")) {
      deleteSelectedWork(id);
      refresh();
    }
  };

  const toggleStatus = (sw: SelectedWork) => {
    saveSelectedWork({ ...sw, status: sw.status === "published" ? "draft" : "published" });
    refresh();
  };

  if (loading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-muted-foreground hover:text-foreground"><ArrowLeft size={18} /></Link>
            <h1 className="font-heading text-lg font-bold text-foreground">Selected Work</h1>
          </div>
          <Button variant="hero" size="sm" asChild>
            <Link to="/admin/selected-work/new"><Plus size={14} className="mr-1" /> New Entry</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="space-y-3">
          {items.map((sw) => (
            <div key={sw.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card">
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-sm font-semibold text-foreground truncate">{sw.title}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">{sw.category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${sw.status === "published" ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}>
                    {sw.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => toggleStatus(sw)}>
                  {sw.status === "published" ? <EyeOff size={14} /> : <Eye size={14} />}
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link to={`/admin/selected-work/${sw.id}`}><Edit size={14} /></Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(sw.id)}>
                  <Trash2 size={14} className="text-destructive" />
                </Button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-center text-muted-foreground py-12">No selected work entries yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSelectedWork;
