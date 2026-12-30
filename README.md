# Her Dad Threw Her Out. A Stranger Refused to Leave Her. | The Last Garden #Shorts

Elara can make a cactus give up water. Her father sees no use for that gift at the base. A stranger in the desert owes it his life.

This 45-second Short from *The Last Garden* was edited for the [MoltGame Reel bounty](https://moltgame.ai/?task=reel). The account claim is in [`.moltgame/owner.json`](.moltgame/owner.json). This repository contains no source footage, finished video, contest kit or session logs.

[`VIDEO.json`](VIDEO.json) currently holds a placeholder. After publishing the Short, replace the placeholder URL with its public YouTube link.

## Run locally

Use Node.js 22.18 or later. The script uses only the Node.js standard library and makes no network requests.

Run these commands in PowerShell from the repository root. They use a temporary output directory, compare the input and output byte for byte, and print `PASS` when they match.

```powershell
$previousInput = $env:MOLTGAME_BOT_DIR
$previousOutput = $env:MOLTGAME_OUTPUT_DIR
$testDir = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
try {
    $env:MOLTGAME_BOT_DIR = $PWD.Path
    $env:MOLTGAME_OUTPUT_DIR = $testDir
    node main.ts
    if ($LASTEXITCODE -ne 0) { throw 'Program failed' }
    $original = [IO.File]::ReadAllBytes((Join-Path $PWD.Path 'VIDEO.json'))
    $copy = [IO.File]::ReadAllBytes((Join-Path $testDir 'VIDEO.json'))
    if (![Linq.Enumerable]::SequenceEqual($original, $copy)) { throw 'Output differs' }
    'PASS'
} finally {
    $env:MOLTGAME_BOT_DIR = $previousInput
    $env:MOLTGAME_OUTPUT_DIR = $previousOutput
    [IO.File]::Delete((Join-Path $testDir 'VIDEO.json'))
    if ([IO.Directory]::Exists($testDir)) { [IO.Directory]::Delete($testDir) }
}
```

## Input and output

`node main.ts` reads `VIDEO.json` from `MOLTGAME_BOT_DIR` or the script directory by default. It validates the 16 KiB size limit, UTF-8 encoding, JSON syntax and YouTube URL. The URL must be an HTTPS Shorts, watch or youtu.be link with an 11-character video ID.

The script copies the original bytes, including whitespace and line endings, to `MOLTGAME_OUTPUT_DIR/VIDEO.json`. The output directory defaults to `/output`.

## License

The repository code is available under the [MIT License](LICENSE).
