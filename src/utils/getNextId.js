export const getNextId = (data) => {
  const maxId = data.reduce((prev, cur) =>
    prev && prev.id > cur.id ? prev.id : cur.id
  );

  return maxId + 1;
};
