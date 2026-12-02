"""Paragraph start times for a re-cut lesson: map each script paragraph's first word (by
cumulative word share) onto the narration transcript's word timings.
python3 starts_from_transcript.py script.txt transcript.json out-starts.json"""
import json, sys
paras = [p for p in open(sys.argv[1]).read().split("\n\n") if p.strip()]
w = json.load(open(sys.argv[2]))
total = sum(len(p.split()) for p in paras); acc = 0; starts = []
for p in paras:
    i = min(len(w) - 1, round(acc / total * len(w)))
    starts.append(0.0 if not starts else round(w[i]["start"] - 0.15, 2)); acc += len(p.split())
json.dump(starts, open(sys.argv[3], "w")); print(starts)
