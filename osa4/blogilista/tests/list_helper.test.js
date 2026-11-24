const { test, describe } = require('node:test');
const assert = require('node:assert');
const listHelper = require('../utils/list_helper');

test('dummy returns one', () => {
  const blogs = [];
  const result = listHelper.dummy(blogs);
  assert.strictEqual(result, 1);
});

describe('total likes', () => {
  test('of one blog equals the likes of that', () => {
    const listWithOneBlog = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
        likes: 5,
        __v: 0,
      },
    ];

    const result = listHelper.totalLikes(listWithOneBlog);
    assert.strictEqual(result, 5);
  });

  test('adds likes from all blogs', () => {
    const blogs = [{ likes: 3 }, { likes: 0 }, { likes: 4 }];
    assert.strictEqual(listHelper.totalLikes(blogs), 7);
  });

  test('of empty list is zero', () => {
    assert.strictEqual(listHelper.totalLikes([]), 0);
  });
});

describe('favorite blog', () => {
  test('returns the blog with most likes', () => {
    const blogs = [
      { title: 'a', author: 'A', likes: 2 },
      { title: 'b', author: 'B', likes: 5 },
      { title: 'c', author: 'C', likes: 1 },
    ];

    const fav = listHelper.favoriteBlog(blogs);
    assert.deepStrictEqual(fav, { title: 'b', author: 'B', likes: 5 });
  });
});

describe('most blogs', () => {
  test('returns author with most blogs', () => {
    const blogs = [{ author: 'A' }, { author: 'B' }, { author: 'B' }, { author: 'C' }];
    const res = listHelper.mostBlogs(blogs);
    assert.deepStrictEqual(res, { author: 'B', blogs: 2 });
  });
});

describe('most likes', () => {
  test('returns author with most likes total', () => {
    const blogs = [
      { author: 'A', likes: 3 },
      { author: 'B', likes: 5 },
      { author: 'A', likes: 4 },
    ];
    const res = listHelper.mostLikes(blogs);
    assert.deepStrictEqual(res, { author: 'A', likes: 7 });
  });
});
