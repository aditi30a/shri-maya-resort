import { Edit3, ImagePlus, LogOut, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api.js";

const resources = ["packages", "events", "rooms", "gallery", "testimonials", "inquiries"];

const templates = {
  packages: { title: "", subtitle: "", price: 0, guestCapacity: "", decorations: "", catering: "", photography: "", eventManagement: "", features: [], images: [{ url: "" }] },
  events: { title: "", category: "", description: "", highlights: [], images: [{ url: "" }] },
  rooms: { name: "", description: "", pricePerNight: 0, capacity: "", amenities: [], availableRooms: 0, images: [{ url: "" }] },
  gallery: { title: "", category: "resort", image: { url: "", alt: "" } },
  testimonials: { name: "", occasion: "", quote: "", rating: 5 },
  inquiries: { status: "contacted" }
};

export default function Admin() {
  const navigate = useNavigate();
  const [resource, setResource] = useState("packages");
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [upload, setUpload] = useState({ title: "", category: "resort", image: null });

  const blank = useMemo(() => templates[resource], [resource]);

  const load = () => api.get(`/api/admin/${resource}`).then(({ data }) => setItems(data));

  useEffect(() => {
    document.title = "Admin Dashboard | SHRI MAYA RESORT";
    load().catch(() => navigate("/login"));
  }, [resource]);

  const logout = () => {
    localStorage.removeItem("shri_maya_token");
    navigate("/login");
  };

  const saveJson = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      const data = JSON.parse(event.target.payload.value);
      if (editing?._id) await api.put(`/api/admin/${resource}/${editing._id}`, data);
      else await api.post(`/api/admin/${resource}`, data);
      setEditing(null);
      await load();
      setMessage("Saved successfully.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Invalid JSON or save failed.");
    }
  };

  const remove = async (id) => {
    await api.delete(`/api/admin/${resource}/${id}`);
    await load();
  };

  const uploadImage = async (event) => {
    event.preventDefault();
    if (!upload.image) return setMessage("Choose an image file first.");
    const formData = new FormData();
    formData.append("image", upload.image);
    formData.append("title", upload.title);
    formData.append("category", upload.category);
    await api.post("/api/admin/gallery/upload", formData);
    setUpload({ title: "", category: "resort", image: null });
    if (resource === "gallery") await load();
    setMessage("Gallery image uploaded.");
  };

  return (
    <main className="min-h-screen bg-royal text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-royal/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link to="/" className="font-display text-xl font-bold tracking-[0.18em]">SHRI MAYA RESORT</Link>
          <button onClick={logout} className="flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm"><LogOut size={16} /> Logout</button>
        </div>
      </header>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
        <aside className="glass rounded-lg p-4">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">Dashboard</p>
          <div className="grid gap-2">
            {resources.map((item) => (
              <button key={item} onClick={() => { setResource(item); setEditing(null); }} className={`rounded-md px-4 py-3 text-left capitalize ${resource === item ? "bg-gold text-royal" : "hover:bg-white/10"}`}>
                {item}
              </button>
            ))}
          </div>
        </aside>

        <div className="grid gap-6">
          <section className="glass rounded-lg p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-display text-3xl font-bold capitalize">{resource}</h1>
              <button onClick={() => setEditing(blank)} className="flex items-center gap-2 rounded-md bg-gold px-4 py-2 font-bold text-royal"><Plus size={16} /> Add New</button>
            </div>
            {message && <p className="mt-4 text-sm text-gold">{message}</p>}
          </section>

          {resource === "gallery" && (
            <form onSubmit={uploadImage} className="glass grid gap-4 rounded-lg p-5 md:grid-cols-[1fr_160px_1fr_auto]">
              <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" placeholder="Image title" value={upload.title} onChange={(e) => setUpload((v) => ({ ...v, title: e.target.value }))} />
              <select className="rounded-md border border-white/15 bg-white/10 px-4 py-3" value={upload.category} onChange={(e) => setUpload((v) => ({ ...v, category: e.target.value }))}>
                {["weddings", "rooms", "events", "dining", "resort"].map((item) => <option className="bg-royal" key={item}>{item}</option>)}
              </select>
              <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3" type="file" accept="image/*" onChange={(e) => setUpload((v) => ({ ...v, image: e.target.files?.[0] }))} />
              <button className="flex items-center justify-center gap-2 rounded-md bg-white px-4 py-3 font-bold text-royal"><ImagePlus size={16} /> Upload</button>
            </form>
          )}

          {editing && (
            <form onSubmit={saveJson} className="glass rounded-lg p-5">
              <div className="mb-4 flex items-center gap-2 text-gold"><Edit3 size={18} /> Edit JSON</div>
              <textarea name="payload" className="min-h-80 w-full rounded-md border border-white/15 bg-[#020916] p-4 font-mono text-sm outline-none focus:border-gold" defaultValue={JSON.stringify(editing, null, 2)} />
              <button className="mt-4 flex items-center gap-2 rounded-md bg-gold px-5 py-3 font-bold text-royal"><Save size={16} /> Save</button>
            </form>
          )}

          <section className="grid gap-4">
            {items.map((item) => (
              <article key={item._id} className="glass rounded-lg p-5">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h2 className="font-semibold">{item.title || item.name || item.interest || item.email}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-mist">{item.description || item.quote || item.message || item.category}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(item)} className="rounded-md border border-white/15 p-3 text-gold"><Edit3 size={16} /></button>
                    <button onClick={() => remove(item._id)} className="rounded-md border border-white/15 p-3 text-red-200"><Trash2 size={16} /></button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </section>
    </main>
  );
}
