const { ApolloServer } = require("apollo-server");
const { gql } = require("graphql");
const { typeDefs, resolvers } = require("../index");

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
          author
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
          author
          published
        }
      }
    `;

    const result = await server.executeOperation({ query: mutation });
    expect(result.errors).toBeUndefined();
    expect(result.data.addBook).toHaveProperty("id");
    expect(result.data.addBook.title).toBe("Test Book");
    expect(result.data.addBook.author).toBe("Test Author");
    expect(result.data.addBook.published).toBe(2023);
  });
});
