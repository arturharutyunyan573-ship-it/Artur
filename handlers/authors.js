import { getAuthors, saveAuthors, getPosts } from '../data/store.js';

export default (emitter) => {


  emitter.on('/authors/create', (req, res, query) => {
    const authors = getAuthors();


    
    if (authors.find(a => a.email === query.email)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Email already exists' }));
    }


    const newAuthor = {
      id: Date.now(),
      name: query.name,
      email: query.email
    };


    authors.push(newAuthor);
    saveAuthors(authors);


    res.statusCode = 201;
    res.end(JSON.stringify(newAuthor));
  });


  emitter.on('/authors', (req, res) => {
    res.end(JSON.stringify(getAuthors()));
  });


  emitter.on('/authors/profile', (req, res, query) => {
    const authors = getAuthors();
    const posts = getPosts();


    const author = authors.find(a => a.id == query.id);


    if (!author) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: 'Not found' }));
    }


    const authorPosts = posts.filter(p => p.authorId == query.id);


    res.end(JSON.stringify({ ...author, posts: authorPosts }));
  });

};