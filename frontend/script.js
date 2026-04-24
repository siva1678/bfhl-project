async function send() {
  const input = document.getElementById("input").value;

  const arr = input.split(",").map(x => x.trim());

  const res = await fetch("http://localhost:3000/bfhl", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      data: arr
    })
  });

  const data = await res.json();
  document.getElementById("output").textContent =
    JSON.stringify(data, null, 2);
}