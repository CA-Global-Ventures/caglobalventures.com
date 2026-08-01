import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  Loader2, Plus, Pencil, Trash2, ArrowUp, ArrowDown, Star, X, Building2, Save,
} from "lucide-react";
import {
  listPartners, createPartner, updatePartner, deletePartner, reorderPartners,
  uploadMedia, fileUrl,
} from "../lib/api";

const EMPTY = { name: "", country: "", industry: "", description: "", website: "", featured: false, logo_media_id: null };
const inputCls = "w-full rounded-xl border border-[#E4E9F2] bg-white px-4 py-2.5 text-sm text-[#0A2540] outline-none focus:border-[#1D4ED8]";

function PartnerForm({ initial, onClose, onSaved }) {
  const [form, setForm] = useState(initial);
  const [logoFile, setLogoFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error("Company name is required."); return; }
    setSaving(true);
    try {
      let logo_media_id = form.logo_media_id;
      if (logoFile) {
        const fd = new FormData();
        fd.append("file", logoFile);
        fd.append("title", `${form.name} logo`);
        fd.append("context", "logo");
        const up = await uploadMedia(fd);
        logo_media_id = up.data.id;
      }
      const payload = { ...form, logo_media_id };
      if (form.id) await updatePartner(form.id, payload);
      else await createPartner(payload);
      toast.success(form.id ? "Partner updated." : "Partner added.");
      onSaved();
      onClose();
    } catch {
      toast.error("Could not save partner.");
    } finally {
      setSaving(false);
    }
  };

  const preview = logoFile ? URL.createObjectURL(logoFile) : (form.logo_media_id ? fileUrl(form.logo_media_id) : null);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A2540]/50 p-4 backdrop-blur-sm" onClick={onClose} data-testid="partner-form-modal">
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={save}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#E4E9F2] bg-white p-7 card-shadow-hover"
        data-testid="partner-form"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-[#0A2540]">{form.id ? "Edit partner" : "Add partner"}</h3>
          <button type="button" onClick={onClose} className="text-[#5B6B84] hover:text-[#0A2540]"><X className="h-5 w-5" /></button>
        </div>

        <div className="mt-6 flex items-center gap-4">
          {preview ? (
            <img src={preview} alt="logo preview" className="h-16 w-16 rounded-xl border border-[#E4E9F2] object-contain" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#1D4ED8]"><Building2 className="h-6 w-6" /></div>
          )}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Logo</label>
            <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files[0])} className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[#EAF0FE] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#1D4ED8]" data-testid="partner-logo-input" />
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Company name *</label>
            <input value={form.name} onChange={set("name")} className={inputCls} data-testid="partner-name" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Country</label>
            <input value={form.country} onChange={set("country")} className={inputCls} data-testid="partner-country" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Industry</label>
            <input value={form.industry} onChange={set("industry")} className={inputCls} data-testid="partner-industry" />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Website URL</label>
            <input value={form.website} onChange={set("website")} placeholder="https://" className={inputCls} data-testid="partner-website" />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs font-medium uppercase tracking-wider text-[#5B6B84]">Description</label>
            <textarea rows={3} value={form.description} onChange={set("description")} className={inputCls} data-testid="partner-description" />
          </div>
          <label className="flex cursor-pointer items-center gap-2 sm:col-span-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="h-4 w-4 accent-[#1D4ED8]" data-testid="partner-featured" />
            <span className="text-sm text-[#0A2540]">Mark as featured partner</span>
          </label>
        </div>

        <button type="submit" disabled={saving} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-70" data-testid="partner-save">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {form.id ? "Save changes" : "Add partner"}
        </button>
      </form>
    </div>
  );
}

export default function AdminPartners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} for new | partner obj

  const load = useCallback(async () => {
    try {
      const res = await listPartners();
      setPartners(res.data);
    } catch { toast.error("Could not load partners."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const move = async (index, dir) => {
    const next = [...partners];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setPartners(next);
    try { await reorderPartners(next.map((p) => p.id)); }
    catch { toast.error("Reorder failed."); load(); }
  };

  const remove = async (id) => {
    try {
      await deletePartner(id);
      setPartners((prev) => prev.filter((p) => p.id !== id));
      toast.success("Partner removed.");
    } catch { toast.error("Delete failed."); }
  };

  return (
    <div className="mt-12" data-testid="admin-partners">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0A2540]">Global Business Partners</h2>
          <p className="mt-1 text-sm text-[#5B6B84]">Add, edit, reorder, or remove partners shown on the homepage.</p>
        </div>
        <button onClick={() => setEditing({ ...EMPTY })} className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]" data-testid="add-partner-btn">
          <Plus className="h-4 w-4" /> Add partner
        </button>
      </div>

      {loading ? (
        <div className="mt-5 flex items-center gap-2 text-[#5B6B84]"><Loader2 className="h-5 w-5 animate-spin" /> Loading…</div>
      ) : partners.length === 0 ? (
        <p className="mt-5 text-[#5B6B84]">No partners yet. Add your first partner — it will appear in the homepage section automatically.</p>
      ) : (
        <div className="mt-5 space-y-3" data-testid="partners-admin-list">
          {partners.map((p, i) => (
            <div key={p.id} className="flex items-center gap-4 rounded-2xl border border-[#E4E9F2] bg-white p-4 card-shadow" data-testid={`partner-row-${p.id}`}>
              <div className="flex flex-col">
                <button onClick={() => move(i, -1)} disabled={i === 0} className="text-[#5B6B84] disabled:opacity-30 hover:text-[#1D4ED8]" data-testid={`partner-up-${p.id}`}><ArrowUp className="h-4 w-4" /></button>
                <button onClick={() => move(i, 1)} disabled={i === partners.length - 1} className="text-[#5B6B84] disabled:opacity-30 hover:text-[#1D4ED8]" data-testid={`partner-down-${p.id}`}><ArrowDown className="h-4 w-4" /></button>
              </div>
              {p.logo_media_id ? (
                <img src={fileUrl(p.logo_media_id)} alt={p.name} className="h-12 w-12 rounded-xl border border-[#E4E9F2] object-contain" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FE] font-display font-bold text-[#1D4ED8]">{p.name?.[0]?.toUpperCase()}</div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-display font-bold text-[#0A2540]">{p.name}</span>
                  {p.featured && <Star className="h-4 w-4 shrink-0 fill-[#1D4ED8] text-[#1D4ED8]" />}
                </div>
                <div className="truncate text-xs text-[#5B6B84]">{[p.country, p.industry].filter(Boolean).join(" · ")}</div>
              </div>
              <button onClick={() => setEditing(p)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E9F2] text-[#1D4ED8] hover:bg-[#EAF0FE]" data-testid={`partner-edit-${p.id}`}><Pencil className="h-4 w-4" /></button>
              <button onClick={() => remove(p.id)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E9F2] text-red-500 hover:bg-red-50" data-testid={`partner-delete-${p.id}`}><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      )}

      {editing && <PartnerForm initial={editing} onClose={() => setEditing(null)} onSaved={load} />}
    </div>
  );
}
