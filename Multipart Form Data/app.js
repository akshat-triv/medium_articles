const express = require('express');
const path = require('path');
const multer = require('multer');

const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'public'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};


const upload = multer({ storage: storage, fileFilter });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/saveFormData', upload.single('profilePic'), (req, res) => {
  console.log(req.body);
  res.status(200).json({ status: 'success' ,message: 'Data successfully uploaded.' });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});