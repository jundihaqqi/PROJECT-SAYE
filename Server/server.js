const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const PORT = 5000; // <-- PENTING, jangan 3000 karena dipakai React

const postRoutes = require('./routes/post.route');
const usersRoutes = require('./routes/users.route');

app.use(cors());
app.use(express.json());

// Connect DB
sequelize.sync()
    .then(() => console.log("MySQL connected"))
    .catch(err => console.error("MySQL failed:", err.message));

app.use('/users', usersRoutes);
app.use('/post', postRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
