const NAMES = ['Esther','Luna','Mia','Hana','Yuna','Jisoo','Aria','Sora','Rina','Eun'];
const CITIES = ['Seoul','Busan','Incheon','Daejeon','Daegu','Jeju'];
const photo = (seed) => `https://picsum.photos/seed/${seed}/900/1400`;

export async function fetchPeople(page = 1, pageSize = 6) {
  const start = (page - 1) * pageSize;
  const list = Array.from({ length: pageSize }, (_, i) => {
    const id = `${page}-${i+1}`;
    const name = NAMES[(start+i) % NAMES.length];
    const age = 22 + ((start+i) % 12);
    const city = CITIES[(start+i) % CITIES.length];
    return {
      id,
      name,
      age,
      location: `${city} · ${10 + ((start+i) % 30)} km`,
      pictures: [photo(id+'a'), photo(id+'b'), photo(id+'c')],
    };
  });
  await new Promise((r)=>setTimeout(r,400));
  return list;
}
