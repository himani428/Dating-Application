export const fetchOpponents = async (page = 1) => {
  const people = Array.from({ length: 5 }, (_, i) => ({
    id: `${page}-${i}`,
    name: `Person ${page}-${i}`,
    age: 20 + i,
    image: `https://picsum.photos/400?random=${Math.random()}`,
  }));

  await new Promise((res) => setTimeout(res, 500));
  return people;
};
