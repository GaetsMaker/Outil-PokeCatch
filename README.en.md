<img src="icons/icon-128.png" alt="Logo: a Poké Ball" width="88">

# Outil Poke'Catch

[Français](README.md) · **English**

**The best team against each legendary, right inside [Poke'Catch](https://pokecatch-online.app).**

A free, **unofficial** tool, in English and French (it follows the game's language). It reads your box by itself, simulates
thousands of battles, gives you your win rate and puts the team in place for you. *(“Outil” is French for “tool”.)*

![The button in the game, the best teams and the Pokémon to raise first](docs/images/en/apercu.png)

- **In the game**: your win rate on each legendary's page, and a button that puts the best team in place.
- **The best teams** with your own Pokémon, in Normal, in Elite I to V and in Shiny Elite.
- **Who to raise first**: the rank or level that adds the most to your win rate.
- **The ideal team** among all the Pokémon in the game, and the ones you still have to catch.
- **Events**: Mega Raid, Underground, Arceus, Candy Factory, Pokéblock boss.
- **Your Shiny Pokédex**: what to catch, and where.

**Contents**: [Install](#install) · [First steps](#first-steps) · [Everything the tool can do](#everything-the-tool-can-do) ·
[Problems and questions](#problems-and-questions) · [Privacy](#privacy) · [Credits](#credits)

## Install

Choose your device:

| Your device | What you need | Download |
|---|---|---|
| **iPhone, iPad** | the [Orion](https://apps.apple.com/app/id1484498200) browser (free) | [**File for Orion**](https://github.com/GaetsMaker/Outil-PokeCatch/raw/main/dist/outil-pokecatch-orion.zip) |
| **Computer** (Chrome, Edge, Firefox…) | the [Tampermonkey](https://www.tampermonkey.net/) extension (free) | [**Script**](https://raw.githubusercontent.com/GaetsMaker/Outil-PokeCatch/main/dist/outil-pokecatch.user.js) |
| **Android** | Firefox and the [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) extension | [**Script**](https://raw.githubusercontent.com/GaetsMaker/Outil-PokeCatch/main/dist/outil-pokecatch.user.js) |
| **Mac with Orion** | Orion | [**File for Orion**](https://github.com/GaetsMaker/Outil-PokeCatch/raw/main/dist/outil-pokecatch-orion.zip) |

On a phone, extensions usually don't work in the game's icon added to the home screen: open the game in the browser. Sign in to
your account in the game to find your progress there.

### iPhone and iPad, with Orion

1. Install [Orion](https://apps.apple.com/app/id1484498200) from the App Store.
2. In Orion, tap the [**File for Orion**](https://github.com/GaetsMaker/Outil-PokeCatch/raw/main/dist/outil-pokecatch-orion.zip)
   link and download it. **Don't unzip it.** Keep it on the iPhone (Files app, “On My iPhone”), not in iCloud Drive.
3. In Orion, open **Extensions** (the puzzle-piece icon, or the menu). Tap **+** at the bottom right, choose to install from a file,
   then pick `outil-pokecatch-orion.zip`. The menu names change a little from one version of Orion to another.
4. Open [pokecatch-online.app](https://pokecatch-online.app) in Orion. If it asks to allow the extension on this site, accept.

The file is greyed out, or nothing happens? In Orion, install the Tampermonkey or Violentmonkey extension instead, then open the
[**Script**](https://raw.githubusercontent.com/GaetsMaker/Outil-PokeCatch/main/dist/outil-pokecatch.user.js) link.

You prefer **Safari**? Install the free [Userscripts](https://apps.apple.com/app/id1463298887) app, turn it on in Settings, Safari,
Extensions. Then open the **Script** link in Safari, and the Userscripts extension: it offers to install it.

### Computer: Chrome, Edge, Opera, Brave, Firefox

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension (or Violentmonkey).
2. **Except in Firefox**: right-click Tampermonkey's icon, then **Manage extension**, and turn on **Allow User Scripts**. If you don't
   see that option, turn on **Developer mode** on the extensions page ([Tampermonkey's help](https://www.tampermonkey.net/faq.php?q=Q209)).
3. Open the [**Script**](https://raw.githubusercontent.com/GaetsMaker/Outil-PokeCatch/main/dist/outil-pokecatch.user.js) link:
   Tampermonkey shows a page, click **Install**.
4. Open [pokecatch-online.app](https://pokecatch-online.app), or reload the page if it was already open.

### Android

Chrome for Android doesn't accept extensions. Install **Firefox**, then in Firefox the
[Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) extension. Open the
[**Script**](https://raw.githubusercontent.com/GaetsMaker/Outil-PokeCatch/main/dist/outil-pokecatch.user.js) link, tap **Install**, then open the game in Firefox.

<details>
<summary><b>Firefox on a computer: the “add-on” version (.xpi)</b></summary>

In this version, the calculator opens in its own tab:
[**File for Firefox**](https://github.com/GaetsMaker/Outil-PokeCatch/raw/main/dist/outil-pokecatch-firefox.xpi).

The file is not signed by Mozilla, so regular Firefox refuses to keep it. The script above is simpler. Otherwise:

- **to try it**: open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…** and pick the file. It stays until
  Firefox is closed;
- **to keep it** (Firefox Developer Edition, Nightly or ESR): in `about:config`, set `xpinstall.signatures.required` to `false`,
  then in `about:addons`, cogwheel, **Install Add-on From File…**.

</details>

### Language

The tool follows the game's language: French if the game is in French, English for every other language. To choose it yourself, use
**Langue · Language** at the very bottom of the calculator, then **Reload now**.

### Update

At the very bottom of the calculator, the tool gives your version and says whether it is **up to date**, with a **Check** button. When a
new version exists, a **yellow dot** appears on the floating button in the game, and a yellow **Update** button at the top of the
calculator: tap it to see what's new, the link and the steps.

- **Script**: your script manager installs new versions by itself.
- **Orion**: download the file with the green button. In Orion's extensions, swipe the old version from right to left to remove it, then
  tap **+** and choose the new file. Your settings and results are kept.
- **Firefox add-on**: install the new file **over the old one**, without removing it: removing it would erase your
  settings and results.

### Uninstall

Remove the extension (or the script in Tampermonkey). Your game is not touched.

## First steps

*The pictures show an example box, on a test page that imitates the game's.*

### 1. Right inside the game

Open a legendary's page, in Normal or in Elite. The tool adds its buttons under your team:

<table>
<tr>
<td width="50%"><img src="docs/images/en/jeu-avant.png" alt="A legendary's page with the tool's buttons, numbered" width="360"></td>
<td width="50%"><img src="docs/images/en/jeu-apres.png" alt="The same page, with the best team in place" width="360"></td>
</tr>
<tr><td align="center"><b>Before</b></td><td align="center"><b>After</b></td></tr>
</table>

1. **Your win rate** with the team in place. It is worked out by itself, and changes when you change your team or the Elite tier.
2. **Use my best team**: the tool searches your box (from 10 seconds to about a minute), then puts the team in place for you.
3. **Details**: opens the calculator on this legendary.
4. **The floating button**: opens the calculator, from any page of the game. Drag it if it's in your way.

**The fight is never started by itself**: you are the one who taps “Fight”.

### 2. With the calculator

<table>
<tr>
<td width="50%"><img src="docs/images/en/calculateur.png" alt="The calculator, with its parts numbered" width="360"></td>
<td width="50%"><img src="docs/images/en/resultats.png" alt="The best team against Mewtwo in Elite II, with its win rate" width="360"></td>
</tr>
<tr><td align="center"><b>Choose</b></td><td align="center"><b>Result</b></td></tr>
</table>

1. **The 4 tabs**: Legendaries, Progress, Events, Tools.
2. **Read your box again**, if you have played since you opened it.
3. **Close**: a search under way goes on while you play.
4. **Choose the legendary**.
5. **Choose the difficulty**, then scroll down and tap **Find the best teams**.

Under a team, **Put this team in the game** opens the legendary's page and puts the 6 Pokémon in place.

On a computer, it's the same, only wider:

![The calculator on a computer](docs/images/en/ordinateur.png)

## Everything the tool can do

Here is the essential. Each part is explained in detail in the **[full guide](docs/full-guide.md)**.

### See all the Elite tiers at once

**All Elite tiers of this legendary** finds the best team and the win rate for each Elite tier, and tells you which one to try next.

**All my legendaries at once** sorts your legendaries from the easiest to the hardest. It takes a few minutes; you can close the
panel and go on playing.

<img src="docs/images/en/toutes-elites.png" alt="Table of Elite I to V against Mewtwo" width="300">

To read the results:

- **R3 (counts as 2.1)**: in Elite, a rank above the number of the Elite tier only counts for 1/10;
- **± 1.5**: the margin of error of the win rate, since battles have a share of luck;
- **the star**: your Pokémon is shiny.

### Know who to raise first

**Progress** tab, then **Find who to raise first**. The tool tries every possible upgrade and replays 1,000 battles: you see how many
points of win rate each rank or level brings you.

**Rank by rank** follows one Pokémon up to rank 5: its stats, the best team with it and your win rate at each step.

<img src="docs/images/en/qui-monter.png" alt="List of the Pokémon to raise, with what each one brings" width="300">

### Find the ideal team

**Progress** tab, then **Ideal team**: the best team among **all the Pokémon in the game**, even those you don't have, with the right
taste for each. The tool shows the ones you already own.

**Which Pokémon to catch** tells you which ones would raise your win rate the most, and where to find them.

<img src="docs/images/en/equipe-ideale.png" alt="The ideal team against Mewtwo in Elite III, among all the Pokémon in the game" width="300">

### Get ready for the events

<table>
<tr>
<td width="50%"><img src="docs/images/en/raid-mega.png" alt="Legendary Mega Raid" width="250"></td>
<td width="50%"><img src="docs/images/en/souterrain.png" alt="Underground" width="250"></td>
</tr>
<tr>
<td valign="top"><b>Mega Raid</b>: this week's Mega, your steps and the best team.</td>
<td valign="top"><b>Underground</b>: the best team for each of the 12 places, the floor reached and the loot.</td>
</tr>
<tr>
<td width="50%"><img src="docs/images/en/arceus.png" alt="Arceus, World boss" width="250"></td>
<td width="50%"><img src="docs/images/en/fabrique.png" alt="Candy Factory" width="250"></td>
</tr>
<tr>
<td valign="top"><b>Arceus</b>: your 3 attacks on the shield and the catch team.</td>
<td valign="top"><b>Candy Factory</b> and <b>Pokéblock boss</b>: the team that goes the furthest, with the type or the boss of the day.</td>
</tr>
</table>

### Complete your Shiny Pokédex and sort your box

<table>
<tr>
<td width="50%"><img src="docs/images/en/pokedex-chromatique.png" alt="Shiny Pokédex" width="300"></td>
<td width="50%"><img src="docs/images/en/ma-boite.png" alt="My box" width="300"></td>
</tr>
<tr>
<td valign="top"><b>Shiny Pokédex</b>: choose a Pokémon, see its region's bonus and what you're missing. <b>Go there</b> opens in the game the place where to find it.</td>
<td valign="top"><b>My box</b>: the real stats of all your Pokémon, and how strong they are against the chosen legendary.</td>
</tr>
</table>

### Borrow a Pokémon from a friend

The tool also tries the Pokémon your friends lend you, only one per team as in the game. Open the “Lent by your friends” tab once in
a legendary's team so that it knows them.

## Problems and questions

**I see neither the buttons nor the floating button.**
Reload the game's page. Check that the extension is on, and allowed on `pokecatch-online.app`. In Chrome or Edge, check step 2 of the
installation. On a phone, play in the browser, not in the app on the home screen.

**“I need your save”.**
Start your game, wait a few seconds, then read your box again with the button at the top of the calculator.

**The search takes long.**
From 10 seconds to a minute is normal, and a little more on an old phone. On iPhone, it pauses when you switch to another app.

**I had 90% and I lost.**
It happens: at 90%, you lose one time in ten. The win rate comes from simulations that follow the game's rules. After a big update of
the game, it may be off until the data catch up.

**The buttons are in my way.**
In the calculator: **Tools**, **My box**, untick “Buttons on the legendaries' pages”.

**The tool is in French.**
Scroll to the very bottom of the calculator, choose **English** under **Langue · Language**, then reload.

**Does the game allow it?**
The game's site publishes no rule about extensions (checked in December 2026): neither approval nor ban. The game penalises modified
saves and cuts off tools that overload its server. This tool does not change your save, does not call the game's server and starts no
battle. It does, however, open pages and put your team in place for you, when you ask it to. If in doubt, ask on the game's Discord: you
use the tool at your own risk.

**On which devices has it been tried?**
In the real game: on iPhone, with Orion. On a computer and in Firefox, it has only been tried on a test page that imitates the game,
and not yet with Tampermonkey, Android or Safari. Tell us if it works for you.

**There's a bug, or I have an idea.**
Open an [issue](https://github.com/GaetsMaker/Outil-PokeCatch/issues): say which device and browser you use, with a screenshot if you can.
That page is public: don't show personal information.

## Privacy

- Your save is read on the game's page and **stays in your browser**. It is sent nowhere.
- No account, no ads, no usage statistics.
- The tool only connects to GitHub, to read two public files: the latest game data, and the number of the tool's latest version.

## Credits

- Battle engine and game data: [pokecatch-sim](https://github.com/nukoahgnay/pokecatch-sim) (MIT licence).
- Places to catch Pokémon: [PokeCatch Online Guide](https://github.com/eeeeeeeedison/pokecatch-online-guide), the community's guide.
- Names of the moves: [PokéAPI](https://github.com/PokeAPI/pokeapi).
- Font: [Jersey](https://github.com/scfried/soft-type-jersey) (SIL Open Font License 1.1).
- Pictures of the Pokémon and items: the game's own (Pokémon Showdown, Smogon Sprite Project, PokeRogue, PokéSprite, Icon Dex).

Pokémon and the related names are trademarks of Nintendo, Game Freak and Creatures. This tool is a free fan project, linked neither to
them nor to the Poke'Catch team.

To change the tool or build it yourself: [docs/developpement.md](docs/developpement.md) (in French).
