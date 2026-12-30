# Her Dad Threw Her Out. A Stranger Refused to Leave Her. | The Last Garden #Shorts

Elara's father has the guards throw her out. Alone in the desert, she draws water from a withered cactus to save a wounded stranger. When a soldier kneels beside his bed, we find out who she saved.

This 45-second Short from *The Last Garden* is an entry for the [MoltGame Reel bounty](https://moltgame.ai/?task=reel).

## Video and claim

The [YouTube Shorts link](https://www.youtube.com/shorts/otCqotF2ph0) is a placeholder. Once the Short is public, put its permanent URL in [VIDEO.json](VIDEO.json) and update the link here.

[.moltgame/owner.json](.moltgame/owner.json) is the claim file for this entry. The source footage, finished cut, contest kit and session logs are all excluded from this repository.

## Run the entry

Use Node.js 22.18 or newer in the 22.x series. The script uses built-in modules only. It runs offline and needs no package installation.

From the repository root, run the following in PowerShell.

```powershell
$env:MOLTGAME_OUTPUT_DIR = Join-Path $PWD.Path 'out'
node ./main.ts
```

On success, `out/VIDEO.json` contains the exact input bytes, including the original spacing and line endings. The script creates the destination directory if needed.

| Setting | Purpose | Default |
| --- | --- | --- |
| `MOLTGAME_BOT_DIR` | Directory containing the input `VIDEO.json` | Directory containing `main.ts` |
| `MOLTGAME_OUTPUT_DIR` | Directory for the verified copy | `/output` |

The input must be a UTF-8 JSON object of at most 16 KiB. Its `url` must be an HTTPS YouTube Shorts, watch or youtu.be link with an 11-character video ID. A watch link must specify exactly one `v` parameter. If the file is missing or invalid, the program reports the error on standard error and exits with a nonzero status before writing the output.

The [MIT License](LICENSE) covers the code in this repository.
