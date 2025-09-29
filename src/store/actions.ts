const getRandomURL = () => {
  const random_string =
    Math.random().toString(32).substring(2, 5) +
    Math.random().toString(32).substring(2, 5);
  return random_string;
};

export const add = (state, action) => {
  const url = action.data;
  const shortUrl = getRandomURL();
  const temp = [...state.items];
  const newItem = {
    url: url.toString(),
    shortUrl: shortUrl,
    views: 0,
  };

  temp.unshift(newItem);
  return { items: [...temp] };
};

export const load = (state, action) => {};
export const addView = (state, action) => {};
