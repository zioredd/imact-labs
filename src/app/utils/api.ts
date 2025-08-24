export async function fetchTweets() {
  const res = await fetch("http://localhost:3000/tweets");
  if (!res.ok) throw new Error("Failed to fetch tweets");
  return res.json();
}
