let generatedCode = "";

async function generateSite() {
  const prompt = document.getElementById("prompt").value;

  const res = await fetch("https://your-backend.onrender.com/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt })
  });

  const data = await res.json();

  generatedCode = data.code;

  document.getElementById("preview").srcdoc = generatedCode;
}

function downloadSite() {
  const blob = new Blob([generatedCode], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "website.html";
  a.click();
}