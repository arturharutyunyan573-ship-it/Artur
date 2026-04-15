import { getPosts, savePosts, getAuthors, getComments, saveComments } from '../data/store.js';

export default (emitter) => {

  emitter.on('/posts/create', (req, res, query) => {
    const authors = getAuthors();


    if (!authors.find(a => a.id == query.authorId)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Author not found' }));
    }


    const posts = getPosts();
    
    const newPost = {
      id: Date.now(),
      title: query.title,
      body: query.body,
      authorId: Number(query.authorId),
      createdAt: new Date().toISOString()
    };

    posts.push(newPost);
    savePosts(posts);

    res.statusCode = 201;
    res.end(JSON.stringify(newPost));
  });

  emitter.on('/posts', (req, res, query) => {
    let posts = getPosts();
    const authors = getAuthors();
    const comments = getComments();

    if (query.authorId) {
      posts = posts.filter(p => p.authorId == query.authorId);
    }

    const result = posts.map(post => {
      const author = authors.find(a => a.id == post.authorId);
      const commentCount = comments.filter(c => c.postId == post.id).length;

      return {
        ...post,
        author,
        commentCount
      };
    });

    res.end(JSON.stringify(result));
  });

  emitter.on('/posts/delete', (req, res, query) => {
    let posts = getPosts();
    let comments = getComments();

    posts = posts.filter(p => p.id != query.id);
    comments = comments.filter(c => c.postId != query.id);

    savePosts(posts);
    saveComments(comments);

    res.end(JSON.stringify({ message: 'Deleted' }));
  });

};