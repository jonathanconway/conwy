import * as genUtils from "./gen-utils.server";
import * as gensMap from "./gens";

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
