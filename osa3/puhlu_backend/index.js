const { app, connectDB } = require('./app');
const PORT = process.env.PORT || 3001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(() => {
    console.error('Could not connect to MongoDB. Check MONGODB_URI.');
    process.exitCode = 1;
  });
