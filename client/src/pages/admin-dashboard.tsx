import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Plus, Edit2, ArrowLeft } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  demoLink: string;
  githubLink: string;
  aiFeature: string;
  sortOrder: number;
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    imageUrl: "",
    demoLink: "",
    githubLink: "",
    aiFeature: "",
    sortOrder: 0,
  });

  useEffect(() => {
    checkAuth();
    fetchProjects();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/admin/check");
      const data = await response.json();
      if (!data.authenticated) {
        setLocation("/admin/login");
      }
    } catch (error) {
      setLocation("/admin/login");
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch projects",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setLocation("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...formData,
      tags: formData.tags.split(",").map((tag) => tag.trim()),
      sortOrder: parseInt(formData.sortOrder.toString()),
    };

    try {
      const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to save");

      toast({
        title: "Success",
        description: editingId ? "Project updated" : "Project created",
      });

      setFormData({
        title: "",
        description: "",
        tags: "",
        imageUrl: "",
        demoLink: "",
        githubLink: "",
        aiFeature: "",
        sortOrder: 0,
      });
      setEditingId(null);
      setShowForm(false);
      fetchProjects();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save project",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (project: Project) => {
    setFormData({
      ...project,
      tags: project.tags.join(", "),
    });
    setEditingId(project.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete");

      toast({ title: "Success", description: "Project deleted" });
      fetchProjects();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete project",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
            Portfolio Manager
          </h1>
          <div className="flex gap-2">
            <Button
              onClick={() => setLocation("/")}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-700 gap-2"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Site
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-slate-600 text-slate-200 hover:bg-slate-700"
              data-testid="button-logout"
            >
              Logout
            </Button>
          </div>
        </div>

        {/* Add Project Button */}
        <div className="mb-8">
          <Button
            onClick={() => {
              setEditingId(null);
              setFormData({
                title: "",
                description: "",
                tags: "",
                imageUrl: "",
                demoLink: "",
                githubLink: "",
                aiFeature: "",
                sortOrder: 0,
              });
              setShowForm(!showForm);
            }}
            className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600"
            data-testid="button-add-project"
          >
            <Plus className="w-4 h-4 mr-2" />
            {showForm ? "Cancel" : "Add Project"}
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8 p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Title
                  </label>
                  <Input
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-project-title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    AI Feature
                  </label>
                  <Input
                    value={formData.aiFeature}
                    onChange={(e) =>
                      setFormData({ ...formData, aiFeature: e.target.value })
                    }
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-ai-feature"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Description
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="bg-slate-700 border-slate-600"
                  data-testid="textarea-description"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Tags (comma separated)
                  </label>
                  <Input
                    value={formData.tags}
                    onChange={(e) =>
                      setFormData({ ...formData, tags: e.target.value })
                    }
                    placeholder="React, TypeScript, etc"
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-tags"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Sort Order
                  </label>
                  <Input
                    type="number"
                    value={formData.sortOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, sortOrder: parseInt(e.target.value) })
                    }
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-sort-order"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Image URL
                  </label>
                  <Input
                    value={formData.imageUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, imageUrl: e.target.value })
                    }
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-image-url"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-2">
                    Demo Link
                  </label>
                  <Input
                    value={formData.demoLink}
                    onChange={(e) =>
                      setFormData({ ...formData, demoLink: e.target.value })
                    }
                    className="bg-slate-700 border-slate-600"
                    data-testid="input-demo-link"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  GitHub Link
                </label>
                <Input
                  value={formData.githubLink}
                  onChange={(e) =>
                    setFormData({ ...formData, githubLink: e.target.value })
                  }
                  className="bg-slate-700 border-slate-600"
                  data-testid="input-github-link"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600"
                data-testid="button-save-project"
              >
                {editingId ? "Update" : "Create"} Project
              </Button>
            </form>
          </Card>
        )}

        {/* Projects List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-100 mb-4">
            Projects ({projects.length})
          </h2>

          {isLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : projects.length === 0 ? (
            <p className="text-slate-400">No projects yet</p>
          ) : (
            projects.map((project) => (
              <Card
                key={project.id}
                className="bg-slate-800 border-slate-700 p-4 hover:border-slate-600 transition"
                data-testid={`card-project-${project.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-100 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-2">
                      {project.description}
                    </p>
                    <div className="flex gap-2 flex-wrap mb-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500">
                      AI: {project.aiFeature}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEdit(project)}
                      variant="outline"
                      size="sm"
                      className="border-slate-600"
                      data-testid={`button-edit-${project.id}`}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(project.id)}
                      variant="destructive"
                      size="sm"
                      data-testid={`button-delete-${project.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
