import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from "react-router-dom"

function PostCard({$id, title, featuredImage}) {
  return (
    <Link to={`/post/${$id}`} className="block h-full group">
      <div className="w-full h-full bg-[#111827]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/20 hover:border-indigo-500/30 flex flex-col">
        <div className="w-full h-48 mb-4 overflow-hidden rounded-xl relative">
          <div className="absolute inset-0 bg-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <h2 className="text-xl font-bold text-slate-200 group-hover:text-indigo-400 transition-colors duration-300 line-clamp-2 mt-auto">
          {title}
        </h2>
      </div>
    </Link>
  );
}

export default PostCard
