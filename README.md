# Customer Lab

Run a made up tea company for three minutes. Something goes wrong with the money. Then switch sides, become the salesperson, and find out why by asking good questions.

**[Play it here](https://customer-lab-challenge.focusedlodge8.chatgpt.site)**

![Three screens from the first game: the start, the Accounting Manager talking, and the VP answering a question](screens.png)

## What's in it

* **Seven games in three levels.** Easy is one person and three questions. Hard is four people and nine questions, and you have to name the real problem.
* **Everyone talks.** Ten people, each with their own voice. Every word is on the screen too.
* **The product comes last.** You find out why, check that it matters, and only then pick what to bring. Sometimes the right answer is nothing.
* **Pages to learn from.** 66 finance words in plain English, what each Ramp product does and who cares about it, and what customers say.

## Run it on your computer

There's nothing to install. From this folder:

```sh
python3 -m http.server 8080 --directory dist
```

Then open http://localhost:8080. Your progress stays in your own browser, and nothing is sent anywhere.

## Check it

```sh
node verify.cjs
```

That runs 27 test files. One of them presses every button in every game to make sure nothing is a dead end. `node server/browser.check.cjs` checks it in a real browser if you have Playwright and Chrome.

## How it was made

Built with AI tools: Grok, Codex and Claude. The voices are AI, made with ElevenLabs. Playing it doesn't call any AI.

An independent project. Not made or endorsed by Ramp or NetSuite. The companies, people and numbers are made up.
