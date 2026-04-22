import axios from "axios";

const extractEmailData = (headers = []) => {
  const getHeader = (name) => headers.find((h) => h.name === name)?.value || "";

  return {
    from: getHeader("From"),
    subject: getHeader("Subject"),
    date: getHeader("Date"),
  };
};

const getToken = (req) => {
  const auth = req.headers.authorization;

  if (!auth) throw new Error("No token provided");

  return auth.split(" ")[1];
};


export const getLatestEmails = async (req, res) => {
  try {
    const accessToken = getToken(req);

    const listRes = await axios.get(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          maxResults: 5,
        },
      },
    );

    const messages = listRes.data.messages || [];

    const emails = await Promise.all(
      messages.map(async (msg) => {
        const res = await axios.get(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            params: {
              format: "metadata",
              metadataHeaders: ["From", "Subject", "Date"],
            },
          },
        );

        return {
          id: msg.id,
          ...extractEmailData(res.data.payload?.headers),
        };
      }),
    );

    res.json(emails);
  } catch (error) {
    console.log("🔥 ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch emails" });
  }
};

// ✅ Search Emails
export const searchEmails = async (req, res) => {
  try {
    const accessToken = getToken(req);
    const { query, pageToken } = req.query;

    const listRes = await axios.get(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          q: query,
          maxResults: 30,
          pageToken,
        },
      },
    );

    const messages = listRes.data.messages || [];

    const emails = await Promise.all(
      messages.map(async (msg) => {
        const res = await axios.get(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            params: {
              format: "metadata",
              metadataHeaders: ["From", "Subject", "Date"],
            },
          },
        );

        return {
          id: msg.id,
          ...extractEmailData(res.data.payload?.headers),
        };
      }),
    );

    res.json({
      emails,
      nextPageToken: listRes.data.nextPageToken || null,
    });
  } catch (error) {
    console.log("🔥 SEARCH ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Search failed" });
  }
};
