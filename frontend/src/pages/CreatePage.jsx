import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    // submit logic later
    if(!title.trim() || !content.trim()){
      toast.error("All fields are required");
       return;
    }
    setLoading(true);
    try{
      await api.post("/notes",{
        title,
        content,
      });
      toast.success("Note created successfully!");
      navigate("/");
   }catch(error){
    console.log("Error creating note",error);
    if(error.response.status === 429){
      toast.error("Slow down! You're creating notes too fast",{
        duration:4000,
        icon:"☠️"
      });
    }else{
      toast.error("Failed to create note");
    }
   }finally{
    setLoading(false);
   }
  };

  return (
    <div className="min-h-screen flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-2xl">

        {/* Back */}
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-gray-300 mb-6 hover:text-white"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Notes
        </Link>

        {/* Card */}
        <div className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-6">

          <h2 className="text-2xl font-semibold text-white mb-6">
            Create New Note
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Title */}
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Title
              </label>
              <input
                type="text"
                placeholder="Note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="
                  w-full rounded-full px-4 py-2
                  bg-transparent text-white
                  placeholder-gray-400
                  border border-white/20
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
                placeholder="Write your note here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="
                  w-full h-32 rounded-xl px-4 py-3
                  bg-transparent text-white
                  placeholder-gray-400
                  border border-white/20
                  focus:border-[#00FF9D]
                  focus:outline-none
                  resize-none
                "
              />
            </div>

            {/* Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="
                  px-6 py-2 rounded-full
                  bg-[#00FF9D] text-black font-medium
                  hover:bg-[#00e68a]
                  transition
                  disabled:opacity-60
                "
              >
                {loading ? "Creating..." : "Create Note"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
