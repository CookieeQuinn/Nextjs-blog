// simple example for testing stopping preview mode manually from your browser.
export default function handler(req, res) {
  res.setDraftMode({ enable: false });
  res.end("Preview mode disabled");
}
