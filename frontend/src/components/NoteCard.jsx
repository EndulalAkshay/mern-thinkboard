import { Link } from "react-router-dom";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note,setNotes}) => {
  const handleDelete = async(e,id)=>{
    e.preventDefault();
    e.stopPropagation();

    if(!window.confirm("Are you sure you want to delete this note?")) return;

    try{
       await api.delete(`/notes/${id}`); 
       setNotes((prev)=>prev.filter((note)=>note._id!=id));
      toast.success("Note deleted successfully");
    }catch(error){
      console.log("Error in handleDelete",error);
      toast.error("Failed to delete note");
    }
  };
  return (
    <Link
      to={`/note/${note._id}`}
      className="
        rounded-xl
        bg-[#1a1412]/80
        backdrop-blur-md
        border border-white/10
        border-t-2 border-[#00FF9D]
        p-5
        hover:-translate-y-1 hover:shadow-[0_0_20px_#00ff9d33]
        transition-all duration-300
        text-white
      "
    >
      {/* Title */}
      <h3 className="text-lg font-semibold mb-1">
        {note.title}
      </h3>

      {/* Content */}
      <p className="text-sm text-white/70 line-clamp-2">
        {note.content}
      </p>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4 text-xs text-white/60">
        <span>
          {new Date(note.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>

        <div className="flex items-center gap-3">
          <PenSquareIcon className="size-4 hover:text-[#00FF9D]" />
          <button className="btn btn-ghost btn-xs text-error" onClick={(e)=>handleDelete(e,note._id)}>
          <Trash2Icon className="size-4 text-red-400 hover:text-red-500" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
