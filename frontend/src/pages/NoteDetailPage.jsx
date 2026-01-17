import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        toast.error("Failed to fetch note");
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch {
      toast.error("Failed to delete note");
    }
  };

  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Title and content are required");
      return;
    }

    setSaving(true);
    try {
      await api.put(`/notes/${id}`, {
        title: note.title,
        content: note.content,
      });
      toast.success("Note updated successfully");
     navigate("/");
    } catch (error){
      console.log("UPDATE ERROR 👉", error.response?.data || error.message);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderIcon className="size-10 animate-spin text-[#00FF9D]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center px-4 py-10 text-white">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
          >
            <ArrowLeftIcon className="size-4" />
            Back to Notes
          </Link>

          <button
            onClick={handleDelete}
            className="
              flex items-center gap-2
              px-4 py-2 rounded-full
              bg-red-500/10 text-red-400
              hover:bg-red-500/20
              transition
            "
          >
            <Trash2Icon className="size-4" />
            Delete Note
          </button>
        </div>

        {/* Card */}
        <div className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6 space-y-6">

          {/* Title */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Title
            </label>
            <input
              type="text"
              value={note.title}
              onChange={(e) =>
                setNote({ ...note, title: e.target.value })
              }
              className="
                w-full rounded-full px-4 py-2
                bg-transparent text-white
                border border-white/20
                placeholder-gray-400
                focus:border-[#00FF9D]
                focus:outline-none
              "
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Content
            </label>
            <textarea
              value={note.content}
              onChange={(e) =>
                setNote({ ...note, content: e.target.value })
              }
              className="
                w-full h-36 rounded-xl px-4 py-3
                bg-transparent text-white
                border border-white/20
                placeholder-gray-400
                focus:border-[#00FF9D]
                focus:outline-none
                resize-none
              "
            />
          </div>

          {/* Save */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="
                px-6 py-2 rounded-full
                bg-[#00FF9D] text-black font-medium
                hover:bg-[#00e68a]
                transition
                disabled:opacity-60
              "
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
