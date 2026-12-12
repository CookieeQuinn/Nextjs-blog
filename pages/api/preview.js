// simple example for testing preview mode manually from your browser.
export default function handler(req, res) {
  res.setPreviewData({});
  res.end("Preview mode enabled");
}
