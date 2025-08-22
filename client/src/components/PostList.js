import { posts } from "../data/posts";
import Post from "./Post";
import "./PostList.css";

function PostList() {
  return (
    <div className="post-list-container">
      {posts.map((post) => {
        return <Post title={post.title} content={post.content} />;
      })}
    </div>
  );
}

export default PostList;
