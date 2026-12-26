import * as genUtils from "@/framework/gen/gen-utils.server";

import * as gensMap from "./gens";

// todo: move this whole gens folder to src; no need to have it here; just the cli entry point can be here but it can import from src
// todo: consider renaming all of the gens to gen-blah-blah-illustration-static; gen is more primary than illustration-static

const args = process.argv.slice(
  process.argv.findIndex((arg) => arg.endsWith("gen.ts")) + 1,
);

const [genName] = args;

function cliRunGen(genName: string) {
  const gens = Object.values(gensMap);
  const gen = gens.find((gen) => gen.name === genName);

  if (!gen) {
    return;
  }

  gen.run({
    genUtils,
  });
}

cliRunGen(genName);
