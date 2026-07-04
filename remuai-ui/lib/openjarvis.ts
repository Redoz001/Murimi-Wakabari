const API_URL = "http://127.0.0.1:8000/v1/chat/completions";

const API_KEY =
  "oj_sk_Qq9Q6v3eqyHn-Nth9_aUyX8NLA_nJflN_YSG3VWhiEM";

export async function askRemuAI(message: string): Promise<string> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama3:latest",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenJarvis API error: ${response.status}`);
  }

  const data = await response.json();

  return (
    data?.choices?.[0]?.message?.content ??
    "I couldn't generate a response."
  );
}