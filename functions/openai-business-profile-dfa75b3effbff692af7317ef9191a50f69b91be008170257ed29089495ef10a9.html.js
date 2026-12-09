// Serve the original verification document directly, without Pages HTML redirects.
const body = "<!doctype html>\n<html><head><meta charset=\"utf-8\"><title>Business profile verification</title></head><body>openai-business-profile-html-file-v1:dfa75b3effbff692af7317ef9191a50f69b91be008170257ed29089495ef10a9:jmwMcvO5qB2-bqsM_w3TDofMlzSkzjUNWfHljsf4RE0</body></html>\n";
function headers() {
  return { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' };
}
export function onRequestGet() {
  return new Response(body, { status: 200, headers: headers() });
}
export function onRequestHead() {
  return new Response(null, { status: 200, headers: headers() });
}
