"""DoseCue dev server: python3 web/dev.py [port]. Standard library only.

Serves the page on this computer only, opens the browser, and reloads the page when a file in web/ changes.
Changing the rules in dosecue/ rebuilds engine.json first (that step needs: pip install pyyaml).
For real model drafts use web/server.py instead.
"""
import http.server, subprocess, sys, threading, time, webbrowser
from pathlib import Path

WEB = Path(__file__).resolve().parent
RELOAD = b"""<script>{let v;setInterval(async()=>{try{const n=await(await fetch('/__version')).text();if(v&&n!==v)location.reload();v=n}catch{}},700)}</script>"""
newest = lambda d, pats: max((f.stat().st_mtime_ns for p in pats for f in d.rglob(p)), default=0)


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(WEB), **k)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/__version": return self.send(str(newest(WEB, ["*.html", "*.css", "*.js", "*.json"])).encode(), "text/plain")
        if path == "/": path = "/index.html"
        if path in ("/index.html", "/app.html", "/login.html"): return self.send((WEB / path[1:]).read_bytes() + RELOAD, "text/html; charset=utf-8")
        super().do_GET()

    def send(self, body, kind):
        self.send_response(200); self.send_header("Content-Type", kind); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)

    def end_headers(self): self.send_header("Cache-Control", "no-store"); super().end_headers()
    def log_message(self, fmt, *a): pass


def watch_rules():
    rules = WEB.parent / "dosecue"; last = newest(rules, ["*.py", "*.yaml"])
    while True:
        time.sleep(1); now = newest(rules, ["*.py", "*.yaml"])
        if now != last:
            last = now; ok = subprocess.run([sys.executable, str(WEB / "build.py")], stdout=subprocess.DEVNULL).returncode == 0
            print("Rules rebuilt" if ok else "Rules not rebuilt: see the error above", flush=True)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
    for port in range(port, port + 20):
        try: srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler); break
        except OSError: continue
    else: sys.exit("No free port found")
    url = f"http://localhost:{port}"
    print(f"DoseCue is running at {url}\nPress Ctrl+C to stop", flush=True)
    threading.Thread(target=watch_rules, daemon=True).start()
    threading.Timer(0.5, webbrowser.open, [url]).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: print("\nStopped")
