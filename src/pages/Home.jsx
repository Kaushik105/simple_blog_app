import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  if (posts.length === 0) {
    return (
      <div className="w-full py-20 mt-4 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <Container>
          <div className="flex flex-col items-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-6 tracking-tight">
              Welcome to MegaBlog
            </h1>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Join our community to read insightful articles, share your knowledge, and connect with other developers.
            </p>
            <Link to="/login" className="px-8 py-3 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1">
              Login to read posts
            </Link>
          </div>
        </Container>
      </div>
    );
  }
  return (
    <div className="w-full py-12">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Latest Posts</h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {posts.map((post) => (
            <div key={post.$id} className="h-full">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;
