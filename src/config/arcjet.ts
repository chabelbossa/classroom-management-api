import arcjet, { shield, detectBot, slidingWindow } from "@arcjet/node";

export const isArcjetConfigured = Boolean(process.env.ARCJET_KEY);

const aj = arcjet({
    key: process.env.ARCJET_KEY || "local-development-placeholder",
    rules: [
        shield({ mode: "LIVE" }),
        detectBot({
            mode: "LIVE",
            allow: [
                "CATEGORY:SEARCH_ENGINE",
                "CATEGORY:PREVIEW",
            ],
        }),
        slidingWindow({
            mode: 'LIVE',
            interval: '2s',
            max: 5,
        })
    ],
});

export default aj;
