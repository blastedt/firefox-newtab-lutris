#!/usr/bin/env fish

echo "hello from timworld!"
/usr/bin/lutris -loj | jq 'sort_by(.lastplayed) | reverse | .[0:5] | map({name, slug, coverPath, lastplayed})' > /home/tim/firefox-newtab/lutris_recent.json