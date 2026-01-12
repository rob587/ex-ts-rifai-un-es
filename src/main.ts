type Recipe = {
  userId: number;
};

type User = {
  birthDate: string;
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const obj = await response.json();
  return obj;
}

async function getChefBirthday(id: number): Promise<string> {
  const recipe: Recipe = await fetchJson<Recipe>(
    `https://dummyjson.com/recipes/${id}`
  );
  const userId: number = recipe.userId;

  const user: User = await fetchJson<User>(
    `https://dummyjson.com/users/${userId}`
  );
  const birthDate: string = user.birthDate;

  return birthDate;
}

(async () => {
  try {
    const birthDate: string = await getChefBirthday(1);
    console.log("compleanno dello chef:", birthDate);
  } catch (error) {
    console.log(error);
  }
})();
