---
# HOW TO USE: this makes a one-page "where to go" sheet for a city, like toolkit/tri-city.md.
# 1. First add the city's places to _data/directory.yml, phoned and with last_verified
#    filled in. The sheet only shows places that Find help near you shows.
# 2. Check the city's district is in _data/areas.yml (under districts:). Use its key below.
# 3. Copy this file to toolkit/<city>.md and fill in the lines marked below.
# 4. Make the Hindi version: copy it to hi/toolkit/<city>.md, keep ref the same,
#    add lang: hi, put /hi/ in front of the permalink and translate title, card_title,
#    summary, city and the text at the bottom.
# The Toolkit page lists the new sheet by itself, under "Local guides by city".

layout: city-sheet
title: "Where to go in Lucknow"              # the heading on the page
card_title: "Lucknow"                        # the name on the Toolkit page's list
ref: sheet-lucknow                           # sheet- + the city. Same in both languages
permalink: /toolkit/lucknow/                 # /toolkit/ + the city
colour: yellow
summary: "One page with the places that can help and the numbers to call. Print it, or keep it on your phone."
city: "Lucknow"                              # the line under the sheet's title
districts: [lucknow]                         # one column per district key, up to three
last_updated: 2026-12-11
---

Anything written here goes into the sheet's "Good to know" box. Keep it to a sentence or two, or delete this line.
