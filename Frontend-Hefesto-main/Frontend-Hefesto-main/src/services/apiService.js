export async function parseCode(code) {
    const response = await fetch("http://localhost:5000/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
    });
    return await response.json();
}
