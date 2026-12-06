#!/bin/bash
cd "$(dirname "$0")"
echo ""
echo "Viva is running on this Mac."
echo "On your phone, join the same Wi-Fi, then open one of these:"
echo ""
ipconfig getifaddr en0 >/dev/null 2>&1 && echo "  http://$(ipconfig getifaddr en0):8731"
ipconfig getifaddr en1 >/dev/null 2>&1 && echo "  http://$(ipconfig getifaddr en1):8731"
echo "  http://localhost:8731"
echo ""
echo "Leave this window open. Close it to stop."
echo ""
python3 -m http.server 8731
