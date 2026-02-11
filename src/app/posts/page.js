"use client";

import { useEffect, useState } from "react";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 6));
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-lg">Loading posts...</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">
        Blog Posts
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post, index) => (
          <div
  key={post.id}
  className="bg-white p-5 rounded-lg shadow border-l-4 border-blue-500"
>
  <h3 className="text-blue-600 font-semibold text-lg mb-2">
    Post {index + 1}
  </h3>

  <p className="text-gray-800">
    This is a sample post fetched from a public REST API.
    It shows how API data can be displayed in a React / Next.js application.
  </p>
</div>

        ))}
      </div>
    </div>
  );
}
