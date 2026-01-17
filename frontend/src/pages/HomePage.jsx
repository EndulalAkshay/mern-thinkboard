import React from 'react';
import { useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from '../components/RateLimitedUI';
import {useEffect} from "react";
import NoteCard from "../components/NoteCard";
import NoteNotFound from '../components/NoteNotFound';
import api from "../lib/axios";
import toast from 'react-hot-toast';



const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto px-6 mt-8">
        {loading && (
          <div className="text-center text-white/70 py-10">
            Loading notes...
          </div>
        )}
        {!loading && notes.length === 0 && !isRateLimited && (
          <NoteNotFound/>
          )}

        {!loading && notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
