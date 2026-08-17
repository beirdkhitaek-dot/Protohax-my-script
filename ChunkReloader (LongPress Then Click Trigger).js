import { defineModule } from "@protohax/userscript";

defineModule(
  {
    name: "ChunkReloader",
  },
  {
    run: {
      type: "trigger",
      name: "Run Sequence",
    },
  },
  (ctx) => {
    let running = false;

    function sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function runSequence() {
      if (running) return;
      running = true;

      const player = ctx.session.entityState.localPlayer;

      // 1. /delhome 2
      player.sendChatMessage("/delhome 2");
      await sleep(1400);

      // 2. /sethome
      player.sendChatMessage("/sethome");
      await sleep(1000);

      // 3. /home 3
      player.sendChatMessage("/home 3");
      await sleep(1500);

      // 4. /home 2
      player.sendChatMessage("/home 2");

      running = false;
    }

    // Run when you click the button
    ctx.options.run.subscribe(() => {
      runSequence();
    });
  }
);