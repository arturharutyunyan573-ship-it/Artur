import { getComments, saveComments, getPosts } from '../data/store.js';

export default (emitter) => {

  emitter.on('/comments/create', (req, res, query) => {
    const posts = getPosts();

    if (!posts.find(p => p.id == query.postId)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Post not found' }));
    }

    const comments = getComments();

    const newComment = {
      id: Date.now(),
      text: query.text,
      postId: Number(query.postId),
      authorName: query.authorName,
      createdAt: new Date().toISOString()
    };

    comments.push(newComment);
    saveComments(comments);

    res.statusCode = 201;
    res.end(JSON.stringify(newComment));
  });

  emitter.on('/comments', (req, res, query) => {
    let comments = getComments();

    comments = comments
      .filter(c => c.postId == query.postId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.end(JSON.stringify(comments));
  });

};