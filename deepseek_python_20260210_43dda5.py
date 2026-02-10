import sys
path = '/home/yourusername/trading-app/backend'
if path not in sys.path:
    sys.path.append(path)

from src.main import app as application