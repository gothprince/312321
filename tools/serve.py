import http.server
import socketserver
import os

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


with socketserver.TCPServer(("127.0.0.1", 8766), Handler) as httpd:
    print("serving on http://127.0.0.1:8766")
    httpd.serve_forever()
