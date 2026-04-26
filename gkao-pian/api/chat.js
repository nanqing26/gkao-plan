export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ans: "请求方式错误" });
  }

  const API_KEY = process.env.API_KEY;
  const { prompt } = req.body;

  try {
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7
      })
    });

    const data = await response.json();
    const ans = data.choices?.[0]?.message?.content || "生成失败";
    res.status(200).json({ ans });
  } catch (error) {
    res.status(500).json({ ans: "服务器错误" });
  }
}