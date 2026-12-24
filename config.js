// Site settings. Leave a value empty to turn that feature off.
export const CONFIG = {
  // URL of the deployed agent Worker, e.g. "https://portfolio-agent.<you>.workers.dev/chat".
  // Empty = the chat answers by keyword search in the browser, with no AI and no cost.
  AGENT_URL: "",

  // Form endpoint that emails you each résumé request (for example a Formspree form URL).
  // Empty = the dialog asks people to message you on LinkedIn instead.
  RESUME_FORM_URL: "",

  // Your photo: save it as site/assets/photo.jpg and set this to "assets/photo.jpg".
  // Empty = your initials show instead.
  PHOTO: "assets/photo.jpg",
};
