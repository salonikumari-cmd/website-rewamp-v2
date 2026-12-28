"""
SuprGTM Website v2 — Local Web Server (Port 8002 by default)
"""
import http.server
import socketserver
import os
import urllib.parse

PORT = int(os.environ.get("PORT", "8002"))
ROOT = os.path.dirname(os.path.abspath(__file__))

ROUTES = {
    "/": "index.html",
    "/how-we-work": "what-and-how.html",
    "/how-we-work.html": "what-and-how.html",
    "/solutions": "services-and-industries.html",
    "/solutions.html": "services-and-industries.html",
}


class SuprGTMHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        clean_path = parsed.path.rstrip("/") or "/"

        if clean_path in ROUTES:
            target = "/" + ROUTES[clean_path]
            if parsed.query:
                target += "?" + parsed.query
            self.path = target
        elif "." not in os.path.basename(clean_path):
            candidate = os.path.join(ROOT, clean_path.lstrip("/") + ".html")
            if os.path.isfile(candidate):
                self.path = clean_path + ".html"

        return super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("", PORT), SuprGTMHandler) as httpd:
        print(f"SuprGTM v2 server running at http://localhost:{PORT}")
        httpd.serve_forever()
