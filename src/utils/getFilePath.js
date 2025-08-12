export const getFilePath = (data) => {
  const { fileObject, fileNameString } = data;
  let filePath;
  if (
    fileObject &&
    Array.isArray(fileObject[fileNameString]) &&
    fileObject[fileNameString].length > 0
  ) {
    filePath = fileObject[fileNameString][0].path;
  }
  return filePath;
};
