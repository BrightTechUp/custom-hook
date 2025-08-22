function Post({ id, title, content }) {
  return (
    <div key={id} className="post">
      <div className="post-title-container">
        <h1>{title}</h1>
        <button>Toggle</button>
      </div>
      <p>{content}</p>
    </div>
  );
}

export default Post;
