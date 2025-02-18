import multer from "multer";

//here we will be using disk storage as some files might be too large to save in buffer memory
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    //cb is nothing but callback
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // we can add unique names refer multer git repo
  },
});

export const upload = multer({ storage: storage });
