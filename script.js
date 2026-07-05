let btn1 = document.querySelector("#cat-button");

btn1.addEventListener("click", async () => {
  let fact = await getCatFact();
  console.log(fact);
  let p = document.querySelector("#result");
  p.innerText = fact;
});

let btn2 = document.querySelector("#dog-button");

btn2.addEventListener("click", async () => {
  let dogImageUrl = await getDogImage();
  console.log(dogImageUrl);
  let p = document.querySelector("#dog-result");
  p.innerHTML = `<img src="${dogImageUrl}" alt="Random Dog Image" style="max-width: 100%; height: auto;">`;
});

let btn3 = document.querySelector("#cat-img-button");
btn3.addEventListener("click", async () => {
  let catImageUrl = await getCatImage();
  console.log(catImageUrl);
  let p = document.querySelector("#Cat-img-result");
  p.innerHTML = `<img src="${catImageUrl}" alt="Random Cat Image" style="max-width: 100%; height: auto;">`;
});

let url3 = "https://api.thecatapi.com/v1/images/search";

async function getCatImage() {
  try {
    let res = await axios.get(url3);
    return res.data[0].url;
  } catch (error) {
    console.error("Error fetching cat image:", error);
    return "Could not fetch a cat image at this time.";
  }
}

let url2 = "https://random.dog/woof.json";

async function getDogImage() {
  try {
    let res = await axios.get(url2);
    return res.data.url;
  } catch (error) {
    console.error("Error fetching dog image:", error);
    return "Could not fetch a dog image at this time.";
  }
}

let url = "https://catfact.ninja/fact";

async function getCatFact() {
  try {
    let res = await axios.get(url);
    return (fact = res.data.fact);
  } catch (error) {
    console.error("Error fetching cat fact:", error);
    return "Could not fetch a cat fact at this time.";
  }
}
