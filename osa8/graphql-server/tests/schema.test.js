const { ApolloServer } = require("apollo-server");
const { gql } = require("apollo-server");

// Schema definition
const typeDefs = gql`
  type Author {
    name: String!
    born: Int
    bookCount: Int
    books: [Book]
  }

  type Book {
    title: String!
    published: Int
    author: Author!
    id: ID!
  }

  type Query {
    bookCount: Int
    allBooks: [Book]
    findBook(id: ID!): Book
    allAuthors: [Author]
  }

  type Mutation {
    addBook(title: String!, author: String!, published: Int!): Book
  }
`;

// Sample data
const books = [
  {
    title: "The Awakening of Spring",
    author: "Dan Simona",
    published: 2009,
    id: "1",
  },
  {
    title: "The Summer of the Magic",
    author: "Dan Simona",
    published: 2010,
    id: "2",
  },
];

const authors = [
  {
    name: "Dan Simona",
    born: 1952,
    bookCount: 2,
    books: ["1", "2"],
  },
  {
    name: "J.K. Rowling",
    born: 1965,
    bookCount: 1,
    books: ["3"],
  },
];

// Resolvers
const resolvers = {
  Query: {
    bookCount: () => books.length,
    allBooks: () => books,
    findBook: (parent, { id }) => {
      const book = books.find(book => book.id === id);
      return book || null;
    },
    allAuthors: () => authors,
  },
  Mutation: {
    addBook: (parent, { title, author, published }) => {
      const newBook = {
        id: String(books.length + 1),
        title,
        author,
        published: parseInt(published),
      };
      books.push(newBook);
      
      // Add author to authors array if not already present
      const existingAuthor = authors.find(a => a.name === author);
      if (!existingAuthor) {
        authors.push({
          name: author,
          born: null,
          bookCount: 1,
          books: [newBook.id]
        });
      } else {
        existingAuthor.bookCount += 1;
        existingAuthor.books.push(newBook.id);
      }
      
      return newBook;
    },
  },
  Book: {
    author: (book) => {
      return authors.find(author => author.name === book.author) || null;
    }
  }
};

// Create a test server
const createTestServer = () => {
  return new ApolloServer({
    typeDefs,
    resolvers,
  });
};

describe("GraphQL Schema Tests", () => {
  let server;

  beforeAll(() => {
    server = createTestServer();
  });

  test("should return book count", async () => {
    const query = gql`
      query {
        bookCount
      }
    `;

    const result = await server.executeOperation({ query });
    expect(result.errors).toBeUndefined();
    expect(result.data.bookCount).toBe(2);
  });

  test("should return all books", async () => {
    const query = gql`
      query {
        allBooks {
          title
          published
          author {
            name
            born
          }
        }
      }
    `;

    const result = await server.executeOperation({ query });
    expect(result.errors).toBeUndefined();
    expect(result.data.allBooks).toHaveLength(2);
    expect(result.data.allBooks[0]).toHaveProperty("title");
    expect(result.data.allBooks[0]).toHaveProperty("published");
    expect(result.data.allBooks[0]).toHaveProperty("author");
  });

  test("should find book by ID", async () => {
    const query = gql`
      query {
        findBook(id: "1") {
          title
          author {
            name
          }
          published
        }
      }
    `;

    const result = await server.executeOperation({ query });
    expect(result.errors).toBeUndefined();
    expect(result.data.findBook).not.toBeNull();
    expect(result.data.findBook.title).toBe("The Awakening of Spring");
  });

  test("should return null for non-existent book", async () => {
    const query = gql`
      query {
        findBook(id: "999") {
          title
        }
      }
    `;

    const result = await server.executeOperation({ query });
    expect(result.errors).toBeUndefined();
    expect(result.data.findBook).toBeNull();
  });

  test("should return all authors", async () => {
    const query = gql`
      query {
        allAuthors {
          name
          born
          bookCount
        }
      }
    `;

    const result = await server.executeOperation({ query });
    expect(result.errors).toBeUndefined();
    expect(result.data.allAuthors).toHaveLength(2);
    expect(result.data.allAuthors[0]).toHaveProperty("name");
    expect(result.data.allAuthors[0]).toHaveProperty("born");
    expect(result.data.allAuthors[0]).toHaveProperty("bookCount");
  });

  test("should add a new book", async () => {
    const mutation = gql`
      mutation {
        addBook(title: "Test Book", author: "Test Author", published: 2023) {
          id
          title
          author {
            name
          }
          published
        }
      }
    `;

    const result = await server.executeOperation({ query: mutation });
    expect(result.errors).toBeUndefined();
    expect(result.data.addBook).toHaveProperty("id");
    expect(result.data.addBook.title).toBe("Test Book");
    expect(result.data.addBook.author.name).toBe("Test Author");
    expect(result.data.addBook.published).toBe(2023);
  });
});
