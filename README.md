# Altamar for T3 Code

Deep navy, periwinkle light, and a small pixel ship sailing across your sidebar. By [Altamar](https://altamar.dev).

![Altamar in dark mode](assets/screenshot-dark.png)

## Install

1. Download [**Altamar.json**](https://github.com/altamar-dev/t3code-theme/releases/latest/download/Altamar.json), or [**Altamar-No-Ship.json**](https://github.com/altamar-dev/t3code-theme/releases/latest/download/Altamar-No-Ship.json) for a plain sidebar.
2. In [T3 Code](https://t3.codes), open **Settings → Appearance → Add theme**.
3. Drop the file in and select **Altamar** or **Altamar No Ship**.

Each file has dark and light, and follows your appearance setting.

<details>
<summary>Install from the terminal</summary>

On the machine that runs your T3 Code server:

```sh
curl -LO https://github.com/altamar-dev/t3code-theme/releases/latest/download/Altamar.json
t3 theme set ./Altamar.json --id altamar
```

This sets the theme for the whole environment. T3 Code currently [drops code highlighting colors](https://github.com/pingdotgg/t3code/issues/49189) from themes set this way, so use **Add theme** if you want those.

</details>

## Light mode

![Altamar in light mode](assets/screenshot-light.png)

## The ship

Dithered pixel art, with a night scene for dark mode and a day scene for light. It stays behind the sidebar header, clear of the search row and buttons, and the sea stretches with the sidebar.

![The sidebar ship in dark and light](assets/sidebar.png)

### Without the ship

Altamar No Ship has the same colors and code highlighting, with a plain sidebar. You can add both and switch between them.

![Altamar No Ship in dark and light](assets/no-ship.png)

## In your editor

The same colors, without the ship, for VS Code, Cursor, VSCodium and Windsurf. Get it from [**Open VSX**](https://open-vsx.org/extension/altamar/altamar-theme), or download [altamar-theme.vsix](https://github.com/altamar-dev/t3code-theme/releases/latest/download/altamar-theme.vsix) and run **Extensions: Install from VSIX** from the command palette.

You can also find it by searching for Altamar under **Add theme** in T3 Code. That version has the colors only, so use `Altamar.json` if you want the ship. The message bubbles also come out grey there, and `Altamar-No-Ship.json` keeps them periwinkle.

![Altamar Dark and Altamar Light in the editor](assets/editor.png)

## Palette

![Altamar palette](assets/palette.svg)

| | Dark | Light |
| --- | --- | --- |
| Background | `#0a0d1f` | `#f2f3f7` |
| Sidebar | `#0e1536` | `#edeffa` |
| Messages | `#222c63` | `#dde1ff` |
| Accent, keywords | `#8e9bff` | `#2a3a9e` |
| Functions | `#b4bdff` | `#4450c4` |
| Types | `#7cd3f7` | `#0b6a8a` |
| Strings | `#8ee6b8` | `#1b7a45` |
| Numbers | `#ffd58a` | `#8a5300` |
| Tags, errors | `#ff9a94` | `#b3261e` |
| Parameters | `#e8c9ff` | `#7a3a96` |

Code colors have at least 4.5:1 contrast against the background in both modes.

## Build it yourself

You need [Bun](https://bun.sh).

```sh
bun run build     # the T3 Code and VS Code themes
bun run package   # dist/altamar-theme.vsix
```

Edit the colors in [`src/palette.json`](src/palette.json), the sidebar styles in [`src/sidebar.css`](src/sidebar.css) and the art in [`src/art`](src/art). `Altamar.json`, `Altamar-No-Ship.json` and `vscode/themes` are generated, so don't edit them by hand.

## License

[MIT](LICENSE). The Altamar name and logo belong to Altamar and aren't covered by the license.

This is a community theme, not affiliated with T3 Code.
