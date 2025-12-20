const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  return blogs.length === 0 ? 0 : blogs.reduce((s, b) => s + (b.likes || 0), 0);
};

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null;
  let fav = blogs[0];
  blogs.forEach((b) => {
    if ((b.likes || 0) > (fav.likes || 0)) fav = b;
  });
  return { title: fav.title, author: fav.author, likes: fav.likes };
};

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null;
  const counts = {};
  blogs.forEach((b) => {
    counts[b.author] = (counts[b.author] || 0) + 1;
  });
  let best = null;
  for (const [author, blogsCount] of Object.entries(counts)) {
    if (!best || blogsCount > best.blogs) best = { author, blogs: blogsCount };
  }
  return best;
};

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null;
  const counts = {};
  blogs.forEach((b) => {
    counts[b.author] = (counts[b.author] || 0) + (b.likes || 0);
  });
  let best = null;
  for (const [author, likes] of Object.entries(counts)) {
    if (!best || likes > best.likes) best = { author, likes };
  }
  return best;
};

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes };
