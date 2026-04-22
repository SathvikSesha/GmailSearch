import { client } from "../config/google.config.js";

export const googleLogin = (req, res) => {
  const url = client.generateAuthUrl({
    access_type: "offline",
    scope: [
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/gmail.readonly",
    ],
  });
  res.json({ url });
};

export const googleCallBack = async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await client.getToken(code);
    client.setCredentials(tokens);
    res.redirect(
      `${process.env.FRONTEND_URL}/dashboard?token=${tokens.access_token}`,
    );
  } catch (error) {
    res.status(500).json({ error: "Auth failed" });
  }
};
