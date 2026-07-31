import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getSelectedWork, saveSelectedWork, SERVICE_CATEGORIES, type SelectedWork } from "@/lib/case-studies-store";
import { useRequireAdmin, adminSignOut } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save } from "lucide-react";

const empty: SelectedWork = {
  id: "",
  title: "",
  slug: "",
  summary: "",
  category: "Infrastructure & Operations",
  relatedServices: [],
  stack: "",
  featuredImage: "",
  relatedCaseStudyId: "",
  status: "draft",
  publishedAt: new Date().toISOString().split("T")[0],
  createdAt: "",
  updatedAt: "",
};

const AdminSelectedWorkForm = () => {
  const { loading, isAdmin } = useRequireAdmin();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new";
  const [form, setForm] = useState<SelectedWork>(empty);

  useEffect(() => {
    if (!isNew && id) {
      const found = getSelectedWork().find((s) => s.id === id);
      if (found) setForm(found);
    } else {
      setForm({ ...empty, id: crypto.randomUUID() });
    }
  }, [id, isNew, navigate]);

  const set = (key: keyof SelectedWork, value: any) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSlug = (title: string) => {
    set("title", title);
    if (isNew) set("slug", title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSelectedWork(form);
    navigate("/admin/selected-work");
  };

  if (loading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/admin/selected-work" className="text-muted-foreground hover:text-foreground"><ArrowLeft size={18} /></Link>
            <h1 className="font-heading text-lg font-bold text-foreground">{isNew ? "New Entry" : "Edit Entry"}</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Title *</label>
              <Input value={form.title} onChange={(e) => handleSlug(e.target.value)} required className="bg-card border-border" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Slug</label>
              <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} className="bg-card border-border" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Summary *</label>
            <Textarea value={form.summary} onChange={(e) => set("summary", e.target.value)} rows={3} required className="bg-card border-border resize-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger className="bg-card border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SERVICE_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Stack / Platform</label>
              <Input value={form.stack} onChange={(e) => set("stack", e.target.value)} className="bg-card border-border" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Related Services (comma-separated)</label>
            <Input value={form.relatedServices.join(", ")} onChange={(e) => set("relatedServices", e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean))} className="bg-card border-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Status</label>
              <Select value={form.status} onValueChange={(v) => set("status", v)}>
                <SelectTrigger className="bg-card border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Publish Date</label>
              <Input type="date" value={form.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} className="bg-card border-border" />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="hero" type="submit">
              <Save size={14} className="mr-1" /> Save
            </Button>
            <Button variant="hero-outline" type="button" onClick={() => navigate("/admin/selected-work")}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSelectedWorkForm;
