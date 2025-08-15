import { useState } from "react";
import PostsObj from "../data/Posts";

function Posts() {
  const [like, setLike] = useState(PostsObj);

  function handleclickLike(id) {
    const updatedPosts = like.map((item) => {
      if (item.id === id) {
        return { ...item, likes: item.likes + 1 };
      }
      return item;
    });
    setLike(updatedPosts);
  }

  function handleclickDislike(id) {
    const updatedPosts = like.map((item) => {
      if (item.id === id) {
        if (item.likes > 0) {
          return { ...item, likes: item.likes - 1 };
        }
      }
      return item;
    });
    setLike(updatedPosts);
  }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {
          like.map((item) =>
            <div key={item.id} class="post-item">
              <div class="post-header">
                <h2>{item.title}</h2>
                <div class="post-social-media-stats">
                  <span class="stats-topic">Likes: </span>
                  <span class="post-likes">{item.likes}</span>
                </div>
              </div>
              <p class="post-content">
                {item.content}
              </p>
              <div class="post-actions">
                <button onClick={() => handleclickLike(item.id)} class="like-button">Like</button>
                <button onClick={() => handleclickDislike(item.id)} class="dislike-button">Dislike</button>
              </div>
            </div>
          )
        }
      </div>
    </div>
  );
}

export default Posts;
