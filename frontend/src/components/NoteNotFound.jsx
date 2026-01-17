import { NotebookIcon } from "lucide-react";
import { Link } from "react-router-dom";

const NoteNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">
      <div className="bg-primary/10 rounded-full p-8">
        <NotebookIcon className="size-10 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">No notes yet</h3>
      <p className="text-base-content/70">
        Ready to organize your thoughts? Create your first note to get started on your journey.
      </p>
      <Link to="/create">
        <button
          className="
            px-6 py-3 rounded-full
            bg-[#00FF9D] text-black font-semibold
            hover:bg-[#00e68a]
            hover:scale-105
            hover:shadow-[0_0_20px_#00ff9d80]
            transition-all duration-300
          "
        >
          Create Your First Note
        </button>
      </Link>
    </div>
  );
};
export default NoteNotFound;
