import { useEffect, useState } from "react";
import Post from "./post";

export default function Posts({ postsPromise }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    postsPromise.then(data => setPosts(data));
  }, []);

  return (
    <div>
      {
        posts.map(post => (
          <Post key={post.id} post={post}></Post>
        ))
      }
    </div>
  );
}