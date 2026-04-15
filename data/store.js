import fs from 'fs';

const readFile = (path) => {
  if (!fs.existsSync(path)) return [];
  return JSON.parse(fs.readFileSync(path, 'utf-8') || '[]');
};

const writeFile = (path, data) => {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
};

export const getAuthors = () => readFile('./data/authors.json');
export const saveAuthors = (data) => writeFile('./data/authors.json', data);

export const getPosts = () => readFile('./data/posts.json');
export const savePosts = (data) => writeFile('./data/posts.json', data);

export const getComments = () => readFile('./data/comments.json');
export const saveComments = (data) => writeFile('./data/comments.json', data);