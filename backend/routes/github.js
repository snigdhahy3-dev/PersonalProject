
import express from "express";
import crypto from "node:crypto";

const router = express.Router();

// Redirect user to GitHub authorization
router.get("/connect", (req, res) => {
    const state = crypto.randomBytes(32).toString("hex");

    res.cookie("github_oauth_state", state, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 10 * 60 * 1000
    });

    const params = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID,
        redirect_uri: process.env.GITHUB_REDIRECT_URI,
        scope: "read:user",
        state: state
    });

    res.redirect(
        `https://github.com/login/oauth/authorize?${params}`
    );
});

// Receive GitHub authorization
router.get("/callback", async (req, res) => {
    const { code, state } = req.query;
    const savedState = req.cookies.github_oauth_state;

    if (!code || !state || state !== savedState) {
        return res.status(400).json({
            error: "Invalid authorization request"
        });
    }

    res.clearCookie("github_oauth_state");

    try {
        // Exchange authorization code for access token
        const tokenResponse = await fetch(
            "https://github.com/login/oauth/access_token",
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    client_id: process.env.GITHUB_CLIENT_ID,
                    client_secret: process.env.GITHUB_CLIENT_SECRET,
                    redirect_uri: process.env.GITHUB_REDIRECT_URI,
                    code: code
                })
            }
        );

        const tokenData = await tokenResponse.json();

        if (!tokenResponse.ok || !tokenData.access_token) {
            return res.status(400).json({
                error: "GitHub authentication failed"
            });
        }

        const accessToken = tokenData.access_token;

        // Retrieve authenticated GitHub user
        const userResponse = await fetch(
            "https://api.github.com/user",
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    Accept: "application/vnd.github+json"
                }
            }
        );

        if (!userResponse.ok) {
            throw new Error("Failed to retrieve GitHub user");
        }

        const user = await userResponse.json();

        res.json({
            message: "GitHub connected successfully!",
            username: user.login,
            githubId: user.id,
            avatar: user.avatar_url,
            profile: user.html_url
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "Failed to connect GitHub"
        });
    }
});

export default router;
