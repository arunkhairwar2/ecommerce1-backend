import { getFilePath } from "./src/utils/getFilePath.js";

const req = {
  files: {
    coverImage: [
      {
        path: "iam path avatar path",
      },
    ],
  },
};
const req2 = {
  files: {
    avatar: [
      {
        path: "i am coverImg path",
      },
    ],
  },
};
const filePath = checkFilePath({ fileObject: req2, fileName: "avatar" });
console.log(filePath);
