from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).parent

class FlirraHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        requested = ROOT / self.path.lstrip('/').split('?', 1)[0]
        if not requested.exists() or requested.is_dir():
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    import os
    port = int(os.environ.get('FLIRRA_PORT', '3001'))
    print(f'Flirra running at http://localhost:{port}')
    ThreadingHTTPServer(('127.0.0.1', port), FlirraHandler).serve_forever()
