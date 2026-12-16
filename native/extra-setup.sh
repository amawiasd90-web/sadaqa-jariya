#!/bin/bash
set -e
sed -i 's#<script src="extra.js"></script>#<script src="extra.js"></script><script src="adhkar.js"></script>#' www/index.html
curl -fsSL --retry 3 https://raw.githubusercontent.com/rn0x/Adhkar-json/93dc3fc489e4291da8816265920b3cb7e2c3b569/adhkar.json | jq -c 'map({c:.category,a:(.array|map({t:.text,n:.count}))})' > www/adhkar.json
test -s www/adhkar.json
