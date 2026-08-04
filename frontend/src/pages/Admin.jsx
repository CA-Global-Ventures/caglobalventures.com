import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  Loader2, LogOut, UploadCloud, Trash2, FileText, ImageIcon, ShieldAlert, LogIn,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import { useAuth } from "../context/AuthContext";
import { listAllMedia, uploadMedia, deleteMedia, fileUrl } from "../lib/api";
import AdminPartners from "../components/AdminPartners";

function LoginScreen() {
  const signIn = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/admin";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8FC] px-5">
      <div className="w-full max-w-md rounded-3xl border border-[#E4E9F2] bg-white p-10 text-center card-shadow" data-testid="admin-login">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0FE] text-[#1D4ED8]">
          <LogIn className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <h1 className="font-display mt-6 text-2xl font-bold text-[#0A2540]">Admin Sign In</h1>
        <p className="mt-2 text-sm text-[#5B6B84]">Sign in with the authorised Google account to manage media.</p>
        <button
          onClick={signIn}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98]"
          data-testid="google-login-btn"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}

function Unauthorized({ email, onLogout }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8FC] px-5">
      <div className="w-full max-w-md rounded-3xl border border-[#E4E9F2] bg-white p-10 text-center card-shadow" data-testid="admin-unauthorized">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <ShieldAlert className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <h1 className="font-display mt-6 text-2xl font-bold text-[#0A2540]">Access restricted</h1>
        <p className="mt-2 text-sm text-[#5B6B84]">
          You're signed in as <span className="font-semibold text-[#0A2540]">{email}</span>, but this area is limited to the CA Global Ventures AB administrator.
        </p>
        <button onClick={onLogout} className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E4E9F2] px-6 py-3 text-sm font-semibold text-[#5B6B84] hover:text-[#0A2540]" data-testid="logout-btn">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await listAllMedia();
      setItems(res.data);
    } catch {
      toast.error("Could not load media.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const doUpload = async (e) => {
    e.preventDefault();
    if (!file) { toast.error("Please choose a file."); return; }
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", title);
    try {
      await uploadMedia(fd);
      toast.success("Uploaded successfully.");
      setFile(null); setTitle("");
      document.getElementById("admin-file-input").value = "";
      await load();
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const doDelete = async (id) => {
    try {
      await deleteMedia(id);
      setItems((prev) => prev.filter((m) => m.id !== id));
      toast.success("Removed.");
    } catch {
      toast.error("Delete failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] pt-28" data-testid="admin-dashboard">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E9F2] pb-6 md:flex-row md:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#0A2540]">Media Admin</h1>
            <p className="mt-1 text-sm text-[#5B6B84]">Signed in as {user.email}</p>
          </div>
          <button onClick={onLogout} className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E4E9F2] bg-white px-5 py-2.5 text-sm font-semibold text-[#5B6B84] transition-colors hover:text-[#0A2540]" data-testid="logout-btn">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <form onSubmit={doUpload} className="mt-8 rounded-3xl border border-[#E4E9F2] bg-white p-7 card-shadow" data-testid="upload-form">
          <h2 className="font-display text-lg font-bold text-[#0A2540]">Upload a file</h2>
          <p className="mt-1 text-sm text-[#5B6B84]">Images appear in the public Gallery. Documents (PDF, Word, Excel) stay private to admin.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">File</label>
              <input
                id="admin-file-input"
                type="file"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
                onChange={(e) => setFile(e.target.files[0])}
                className="rounded-xl border border-[#E4E9F2] bg-white px-4 py-2.5 text-sm text-[#0A2540] file:mr-3 file:rounded-full file:border-0 file:bg-[#EAF0FE] file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-[#1D4ED8]"
                data-testid="file-input"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Title (optional)</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Atlantic salmon"
                className="rounded-xl border border-[#E4E9F2] bg-white px-4 py-2.5 text-sm text-[#0A2540] outline-none focus:border-[#1D4ED8]"
                data-testid="title-input"
              />
            </div>
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-70 active:scale-[0.98]"
              data-testid="upload-btn"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />} Upload
            </button>
          </div>
        </form>

        <div className="mt-10">
          <h2 className="font-display text-lg font-bold text-[#0A2540]">Media library</h2>
          {loading ? (
            <div className="mt-5 flex items-center gap-2 text-[#5B6B84]"><Loader2 className="h-5 w-5 animate-spin" /> Loading…</div>
          ) : items.length === 0 ? (
            <p className="mt-5 text-[#5B6B84]">No files yet. Upload your first image or document above.</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="media-list">
              {items.map((m) => (
                <div key={m.id} className="overflow-hidden rounded-2xl border border-[#E4E9F2] bg-white card-shadow" data-testid={`media-item-${m.id}`}>
                  <div className="relative h-44 bg-[#F5F8FC]">
                    {m.category === "image" ? (
                      <img src={fileUrl(m.id)} alt={m.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-[#1D4ED8]">
                        <FileText className="h-10 w-10" strokeWidth={1.4} />
                        <span className="text-xs uppercase tracking-wider text-[#5B6B84]">Document</span>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                      {m.category === "image" ? <ImageIcon className="h-3 w-3" /> : <FileText className="h-3 w-3" />} {m.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-semibold text-[#0A2540]">{m.title}</div>
                      <div className="truncate text-xs text-[#5B6B84]">{m.original_filename}</div>
                    </div>
                    <button
                      onClick={() => doDelete(m.id)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E9F2] text-red-500 transition-colors hover:bg-red-50"
                      data-testid={`delete-${m.id}`}
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <AdminPartners />
      </div>
    </div>
  );
}

export default function Admin() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F8FC]">
        <Loader2 className="h-8 w-8 animate-spin text-[#1D4ED8]" />
      </div>
    );
  }
  if (!user) {
    return <><PageMeta title="Admin — CA Global Ventures AB" description="Administrator area." /><LoginScreen /></>;
  }
  if (!user.is_admin) {
    return <Unauthorized email={user.email} onLogout={logout} />;
  }
  return (
    <>
      <PageMeta title="Media Admin — CA Global Ventures AB" description="Administrator media management." />
      <Dashboard user={user} onLogout={logout} />
    </>
  );
}
