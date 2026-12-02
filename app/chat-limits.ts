/** Hard caps so a public chat can't run up the AI bill. The route and the chat window both enforce them. */
export const CHAT_LIMITS = { messages: 24, chars: 1000 };

/** The only error texts the chat window shows word for word. Anything else (a platform timeout, a network
    drop) gets the friendly fallback, so visitors never see raw error codes. */
export const CHAT_ERRORS = {
  tooFast: "You’re typing faster than I can think. Give me a minute, then try again.",
  tooLong: "This chat’s got long enough that a call would be quicker. Book one at cal.com/1655studio",
};
