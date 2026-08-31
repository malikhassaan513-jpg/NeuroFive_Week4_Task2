const { v4: uuidv4 } = require("uuid");
const store = require("./store");

class Post {
  static create({ title, body, authorId }) {
    const post = {
      id: uuidv4(),
      title,
      body,
      authorId,
      createdAt: new Date().toISOString(),
    };
    const posts = store.readPosts();
    posts.push(post);
    store.writePosts(posts);
    return post;
  }

  static all() {
    return store.readPosts();
  }

  static findById(id) {
    return store.readPosts().find((p) => p.id === id) || null;
  }

  static remove(id) {
    const posts = store.readPosts();
    const idx = posts.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    posts.splice(idx, 1);
    store.writePosts(posts);
    return true;
  }
}

module.exports = Post;
