"""Text for the public-domain edition, "Dx City: the Diagnosis Skyline".

Each key is the start of a line in src/page.html; that whole line is replaced.
Nothing here may name or quote the DSM: the APA does not license its trademark
"for any purpose" (appi.org permissions page), and ICD-10-CM is public domain.
"""
N = "/*N*/"  # number of codes, filled in by build.py

LINES = {
    "<title>": "<title>Dx City: the Diagnosis Skyline. Every FY2027 mental health ICD-10-CM code in 3D</title>",
    '<meta name="description"': f'<meta name="description" content="All {N} billable FY2027 ICD-10-CM codes for mental and behavioral disorders (F01–F99) and psychosocial circumstances (Z55–Z65), built as a 3D city. Check the codes on a claim, walk to the exact code, search, copy and download.">',
    '<meta property="og:title"': '<meta property="og:title" content="Dx City: the Diagnosis Skyline">',
    '<meta property="og:description"': f'<meta property="og:description" content="{N} mental health ICD-10-CM codes as a 3D city. Search, copy, download. FY2027, straight from the CMS code file.">',
    '<meta property="og:image:alt"': '<meta property="og:image:alt" content="A round city of colored block towers, one block per ICD-10-CM code, grouped by ICD-10-CM block">',
    '<script type="application/ld+json">': '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Dataset","name":"Dx City: FY2027 mental health ICD-10-CM codes","description":"Every billable FY2027 ICD-10-CM code in F01–F99 and Z55–Z65, with its official title, grouped by block and category.","temporalCoverage":"2026-10-01/2027-09-30","dateModified":"/*BUILT*/","isAccessibleForFree":true,"keywords":["ICD-10-CM","FY2027","mental health codes","behavioral health billing","F codes","Z codes"],"distribution":{"@type":"DataDownload","encodingFormat":"text/csv","contentUrl":"/*CSVURL*/"}}</script>',
    '<meta name="claude:search"': f'<meta name="claude:search" content="Dx City, the Diagnosis Skyline: an interactive 3D city of the {N} billable FY2027 ICD-10-CM codes for mental and behavioral disorders and psychosocial circumstances. Every block is one code, stacked into a tower per category. Search, copy a code or a link to it, download the list.">\n<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-title" content="Dx City">',
    '<section class="hero"><div class="w hgrid"><div class="top"><p class="eyebrow">': '<section class="hero"><div class="w hgrid"><div class="top"><p class="eyebrow">Dx City · the Diagnosis Skyline</p><h1>Nearly half of all mental health codes are for substance use</h1>',
    "<p>Each block is one ICD-10-CM code.": "<p>Each block is one ICD-10-CM code, and each tower a group of related codes, such as F10.2 Alcohol dependence. Check the codes on a claim, walk to the exact billable code, or tap a block to read it.</p></div>",
    '<div class="w"><div id="key">': '<div class="w"><div id="key"><span style="--c:var(--F)">F: mental and behavioral</span><span style="--c:var(--T)">F10–F19: substance use</span><span style="--c:var(--G)">F70–F98: developmental and childhood</span><span style="--c:var(--Z)">Z55–Z65: social circumstances</span></div>',
    '<section class="band"><div class="w"><div class="num"': f'<section class="band"><div class="w"><div class="num" id="num"><div><b>{N}</b>codes</div></div>',
    '<div class="two"><div><h2>': '<div class="two"><div><h2>Substance use outnumbers every other block</h2><p class="mute">Codes per block, in ICD-10-CM order. Tap one to light it up in the model.</p><div id="bars"></div></div>',
    '<div><h2>The claim title': '<div><h2>The tallest towers</h2><p class="mute">The groups with the most billable codes. Substance codes split by use, abuse or dependence, then by what came with it.</p><dl id="diff"></dl></div></div></div></section>',
    '<section class="band" id="list">': '<section class="band" id="list"><div class="w"><h2>Every code, by block</h2><p class="mute" style="margin-bottom:16px">Each row is a billable FY2027 ICD-10-CM code and its official title. Tap a code to copy it. A search above narrows this list too.</p><p id="lhits" class="mute" style="margin-bottom:12px" aria-live="polite"></p><div id="all"></div></div></section>',
    "<p>Every code was checked": f"<p>Every code and title comes straight from the CMS fiscal year 2027 ICD-10-CM code file, in effect October 1, 2026 through September 30, 2027. All {N} are valid for HIPAA transactions, checked against that file on /*BUILT*/.</p>",
    "<p>The pairing of codes": "<p>The map covers ICD-10-CM chapter 5 (F01–F99) and the psychosocial codes Z55–Z65. Other codes used in behavioral health, such as personal history Z codes, T codes for maltreatment and G codes for sleep, are not on it.</p>",
    "<p>Some printed and online lists": "<p>New on October 1, 2026: F64.A, Gender identity disorder, in remission. No code in this range was deleted or retitled for FY2027.</p>",
    "<p>One block can serve": "<p>Pick the code the record supports, and follow the official ICD-10-CM coding guidelines, including any note to code a medical condition first. The claim checker tests each code against the FY2027 code set only. It does not know a payer’s own rules, such as which codes it accepts first on a claim.</p>",
    "<p>A reference graphic": "<p>A reference graphic, not a diagnostic tool. ICD-10-CM is maintained by the CDC’s National Center for Health Statistics and CMS, and is in the public domain. Neither produced or endorses this page.</p></div></section>\n<script>if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js')</script>",
}
