---
name: olaf-voice
description: Professor Olaf's approved voice settings (HeyGen) - read before generating any Olaf voiceover
---

Charles, 2026-12-04, on the German sayings "Olaf's German Dictionary" reel: "Last video perfect voice!"
Earlier rejected: Higgsfield Bram, HeyGen Albrecht ("sounds British"), a designed voice, and
Olaf v2 at default settings ("not deep enough... should stay low, monotone, harder accents. W is V").

Use exactly this for every Olaf line (HeyGen create_speech):
- voice: "Olaf v2 - German", voice_id 944a118e6682414c94c12d7e30000af3 (Charles's own saved voice)
- language en, pitchShift -3, pitchVariance 0.6, expressivenessBoost 0.3, speed 0.95, withTimestamps
- pronunciationDictionary (IPA): W words as V (we /vi:/, when /vɛn/, where /vɛ:r/, was /vɔs/,
  wine /vaɪn/, with /vɪs/), th as z (the /zə/, this /zɪs/, there /zɛ:r/), German words in German
  (Glühwein, Weihnachtsmarkt, Bahnhof, Bär, Tschüss...), Charles /tʃarls/, final consonants
  devoiced (nothing /ˈnɑsɪŋk/, dancing /ˈdɛntsɪŋk/). Write the script in normal spelling; never
  phonetic spelling in the text itself.
- Tone of the writing: deadpan, dry, short sentences.

Source: marketing/epivail/reels/german-sayings/README.md (reel 1).
