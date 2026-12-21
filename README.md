# PaperGroove

**Print a voice. Play a photo.**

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
