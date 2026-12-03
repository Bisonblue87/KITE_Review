export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // If someone submits the Feedback form, send the email
    if (url.pathname === "/api/feedback" && request.method === "POST") {
      try {
        const { role, category, message, page } = await request.json();

        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "KITE Governance <onboarding@resend.dev>",
            to: ["aaron.ferguson@ndepthsecurity.com"],
            subject: `[KITE Feedback] ${category || "General"} (${role || "User"})`,
            text: [
              `Role: ${role || "Not specified"}`,
              `Category: ${category || "General"}`,
              `Page/Tab: ${page || "Benchmark Hub"}`,
              ``,
              `Feedback:`,
              message || "(No message provided)",
            ].join("\n"),
          }),
        });

        if (!emailRes.ok) {
          const err = await emailRes.text();
          return new Response(JSON.stringify({ error: err }), { status: 500 });
        }

        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 400 });
      }
    }

    // For everything else, just show the normal website (index.html)
    return env.ASSETS.fetch(request);
  },
};
Step 2: Tell 
