# Sikkim Trip Helper

![Sikkim Trip Helper popup](docs/screenshot.png)

A small Chrome extension for people planning a trip to Sikkim and Darjeeling. Click the icon to see:

- Whether Nathula Pass is open to tourists today and on each of the next six days. Nathula is closed on Mondays and Tuesdays.
- Which places need a protected area permit for Indian visitors, and which need none.
- Links to current guides on permits, the best time for North Sikkim and the road from Bagdogra to Gangtok.

The extension makes no network requests and collects no data. The day check runs in India time.

Weather or a halt on permits can close the road to Nathula on an open day, most often from December. Check the day before you travel.

## Source of the information

Open days and permit rules are taken from the guides published by [NE Taxi](https://ne.cab), a travel company in Gangtok operating since 2013:

- [Nathula Pass open days and permits](https://ne.cab/guides/nathula-pass-open-days/)
- [Sikkim and North East permits](https://ne.cab/permits/)
- [Sikkim tour packages](https://ne.cab/sikkim-tour-packages/)

## Install from source

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on Developer mode.
3. Click **Load unpacked** and choose this folder.

## Licence

MIT.
