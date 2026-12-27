# PaperGroove

**Keep the photo. Keep the sound.**

[Open Digital Memories](https://obsanedea.github.io/PaperGroove/memory.html) to store an original recording in a PNG. Choose a photo and an audio file up to 32 MiB. Save the result and share it as a **file**. Open the PNG in Digital Memories to listen or download the exact audio. Save memory.html for offline use. No upload required.

The photo is rendered to PNG with a maximum edge of 3200 pixels. The audio is copied intact, including any metadata. Browser recording stores the browser’s own encoded output as received. Playback depends on browser codec support. Anyone with the file can extract the sound. Keep backups and share only with permission.

Prints, screenshots and image processing can remove this digital audio. The two printable formats below use lossy compression and cannot recover an original audio file exactly.

### PG 03 format

The private PNG chunk `pgAU` immediately precedes IEND. Its payload is ASCII 1, a big-endian 32-bit UTF-8 filename length, the filename and the complete original audio bytes. The reader checks CRCs for accidental corruption. They provide no proof of authorship. Before download, the writer reopens its output and compares every audio byte. Run `python memory-test.py` with Playwright and Chromium installed for round-trip and damage tests.

[Open Voice Sheets and the phone scanner](https://obsanedea.github.io/PaperGroove/voice.html) · [Open the original circular photo records](https://obsanedea.github.io/PaperGroove/)

## Regular phone cameras

[Listen to the demo](https://obsanedea.github.io/PaperGroove/listen.html#demo) or open [Voice Sheets](https://obsanedea.github.io/PaperGroove/voice.html) and choose **Make a QR for phone cameras**. Print the QR beside an existing sheet, leaving the dots and white margins clear. The old square patterns still require the PaperGroove scanner. A regular camera recognizes the new QR.

Point a QR-capable camera at the code, tap the link and press Play if needed. The player needs internet access. No app installation or second photo is required.

- The built-in demo has a short URL to a copy included in the public player.
- For recordings up to 25 seconds, the QR link contains compressed speech in the URL fragment. The studio automatically selects a speech rate based on duration. No recording upload is needed. Print dense codes at least 12 cm wide. Some camera apps may miss dense QR codes or truncate long links. Try the printed code before giving it away.
- For a longer recording, save the generated audio player HTML file and publish it with a static web host you control, or use an existing public HTTPS audio link. Paste that URL in the QR maker. The code opens that address directly. The link must stay available and may be subject to the host's playback rules.

Anyone who has the QR, its link or the hosted file can listen. Embedded voice links may appear in browser history or synced tabs. Only share recordings with permission.

QR generation uses [Project Nayuki’s QR Code generator](https://github.com/nayuki/QR-Code-generator) under the MIT license included in the studio.

## Voice sheets • PG 02

Each page carries speech in ink. A phone running the reader can reconstruct the sound from the page image. The four dots register the page. The smaller squares help the reader correct local distortion. This is an experimental format. One phone photograph of a curved print of the 20.24-second demo recovered the exact digital payload at both 3024 × 4032 and 2100 × 2800 after local HEIC conversion. This tests the scanner, not native HEIC support in every browser. If your browser cannot open the photo, export it as a full-resolution JPEG. Other devices, prints and longer recordings still need field testing.

| Setting | Seconds per sheet | Codec 2 mode |
| --- | ---: | --- |
| Clearer | 48 | 1300 |
| Balanced | 90 | 700C |
| Longest | 140 | 450 |

These are speech codecs. The longest setting can sound robotic. Listen before printing. Keep the original audio separately.

1. Record up to 10 minutes or import up to 30 minutes of audio under 150 MB. Device memory can limit long recordings. The studio splits longer recordings automatically.
2. Select **Test scan** to read back the rendered pixels. Select **Print all pages** for portrait A4 or Letter. Use high quality on plain white paper and turn browser headers and footers off.
3. Open [the scanner](https://obsanedea.github.io/PaperGroove/voice.html) on your phone. Choose **Scan with camera** or **Open photos**. Use one picture per sheet, in any order. Use the normal 1× lens in even light, keep the paper flat, fill the frame, and include all four corner dots. Avoid folds and glare. A 300 dpi flatbed scan is another option.
4. Look for the checksum confirmation. Press play for the current page or **Play all** for a complete set. Scans are held in memory during this visit. Scanning a different recording replaces the current one.

Audio and images stay in the browser. The online studio downloads pinned [Codec 2 WebAssembly files](https://github.com/rameshvarun/codec2-emscripten/tree/68e323e8659a24efe600422861c3b50b3944e1eb) from jsDelivr or GitHub. Choose **Save offline studio** after loading to preserve a self-contained reader. Anyone with the image and software can play it. Record with consent.

### Technical notes

The application is in `voice.html`. It stores 8 kHz speech in 40 ms frames, packing only the 52, 28 or 18 significant bits per frame. A page carries a 16-byte header, speech bits, padding and a CRC-32 in 8,030 bytes. It uses 55 interleaved Reed–Solomon (255,146) blocks. Each can correct up to 54 erroneous bytes. These limits apply per block. A readable header and valid checksum are required. Checksums do not authenticate a recording.

Run `node voice-test.cjs` to check all three packing limits, block repair and synthetic camera distortions. These tests use simulated photos. For a physical test print the included 20-second demo in the web studio. A successful scan begins with a synthesized voice saying “This is Paper Groove.”

Codec 2 credits and source for rebuilding the replaceable codec components are available in the [upstream build script](https://github.com/rameshvarun/codec2-emscripten/blob/68e323e8659a24efe600422861c3b50b3944e1eb/build.sh), [patch](https://github.com/rameshvarun/codec2-emscripten/blob/68e323e8659a24efe600422861c3b50b3944e1eb/codec2.patch) and [Codec 2 source tree](https://github.com/drowe67/codec2/tree/67f31bce663caef85abb5dd2df62fb996b246c05). The codec files are [LGPL 2.1](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html). In an offline copy the bundle is a JSON array of base64 strings in encoder JS, encoder WASM, decoder JS, decoder WASM order.

---

## Original photo records • PG 01

Picture a birthday card that still sings when the website is gone. PaperGroove stores up to three seconds of sound in the black and white rings of a printable record. The center can hold a photograph.

[Open the studio](https://obsanedea.github.io/PaperGroove/) · [Download the offline reader](https://github.com/Obsanedea/PaperGroove/raw/refs/heads/main/index.html)

## Prove it in a minute

1. Play the glass bells. Choose **Save PNG**.
2. Download and open `index.html` locally in a fresh browser window. Disconnect from the internet.
3. Choose **Open a record**, select your PNG and press play. The player reconstructs the audio from the visible pixels alone. There is no embedded audio attachment or remote audio ID.
4. Try your own recording or import a short audio file and move the start slider. Add a center photo and save a new PNG. Keep the original recordings.

## From ink to sound

The digital PNG is the best starting point. Physical printing and phone capture are experimental. Print the whole square at about 175 mm on flat matte paper. Keep the four black dots. Use a 300 dpi flatbed scan or a sharp, evenly lit overhead picture cropped closely around the square. Aim for 1,800 or more pixels across. Bent paper, lens distortion, shadows, resizing and heavy image compression can defeat recovery.

**Test scan** checks the current canvas. Use **Open a record** to check a scan of an actual print. Save your current work before opening another record. A successful scan makes a new record with the recovered sound and a plain center label.

Anyone with the image and reader can hear the recording. Record with consent. The studio processes files locally, with no external libraries, analytics or upload endpoints. Opening the hosted page still contacts GitHub. Save the HTML alongside your pictures for offline use.

## PG 01 format

The single HTML file contains the complete reference encoder and decoder. Search for `function encode`, `function ink` and `function scan`.

- A 360-unit square has a center at (180, 180) and four solid registration dots of radius 8 at every combination of 16 and 344. The reader fits a projective transform to their centers and tries four rotations.
- Rings 56 through 159 each span one radial unit. Ring r has round(2π(r + 0.5)) equal sectors clockwise from the positive x axis in image coordinates. Read from the inside outward.
- Audio is mono at 8,000 samples per second, with two adaptive differential bits per sample. The lossy codec favors short voice messages. See `audio()` for exact predictor and step updates.
- Write identifiers 0x5047, sample count and checksum as three 16-bit little-bit-first fields, then two bits per code, least significant first. CRC-16 uses polynomial 0x1021 and initial value 0xffff over one byte per code.
- Zero-pad to 4,370 groups of 11 bits. Use even-parity Hamming(15,11) with parity at positions 1, 2, 4 and 8. Write each position across all groups before advancing. Pad remaining sectors with zeros.
- XOR each sector with the high bit of the next unsigned 32-bit state, starting at 1977 and updating with multiplier 1664525 and increment 1013904223. One means black. This evens out the ink distribution. The checksum detects many read errors and provides no authentication.

## Tests

Run `node test.cjs` in this directory. No install step. Tests exercise synthetic audio, localized data loss, corruption rejection, noisy raster images, rotation and perspective. They do not measure performance on physical printers or cameras.

## Related work

[CVQR](https://github.com/alekm/cvqr) is another approach to carrying short speech in printed symbols. PaperGroove uses its own circular layout and codec. The formats are incompatible.