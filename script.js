async function getJoke() {
  const jokeText = document.getElementById("joke");

  jokeText.innerText = "Loading joke... 😂";

  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();

    jokeText.innerText = `${data.setup} 🤔\n\n${data.punchline} 😂`;
  } catch (error) {
    jokeText.innerText = "Oops! Failed to fetch a joke. Try again!";
  }
}