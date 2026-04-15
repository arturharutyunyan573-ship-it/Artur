import { getAuthors, getPosts, getComments } from '../data/store.js';

export default (emitter) => {

  emitter.on('/stats', (req, res) => {
    const authors = getAuthors();
    const posts = getPosts();
    const comments = getComments();

    const mostActive = authors.map(a => {
      return {
        name: a.name,
        count: posts.filter(p => p.authorId == a.id).length
      };
    }).sort((a, b) => b.count - a.count)[0];

    const latestPost = posts.sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    )[0];

    res.end(JSON.stringify({
      totalAuthors: authors.length,
      totalPosts: posts.length,
      totalComments: comments.length,
      mostActiveAuthor: mostActive ? mostActive.name : null,
      latestPost: latestPost ? latestPost.title : null
    }));
  });

};