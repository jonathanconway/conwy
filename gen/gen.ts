import { Gen } from "@/framework";
import { GenSchemaRoot } from "@/framework";

import * as genUtils from "./gen-utils";
import * as gensMap from "./gens";

const args = process.argv.slice(
  process.argv.findIndex((arg) => arg.endsWith("gen.ts")) + 1,
);

const argsMap = Object.fromEntries(
  args
    .filter((arg) => arg.startsWith("--"))
    .map((arg) => {
      const [first, second] = arg.split("=");
      const name = first.replace("--", "");
      const value = JSON.parse(`"${second}"`);
      return [name, value];
    }),
);

const [genName] = args;

const gen = (gensMap as Record<string, Gen<GenSchemaRoot>>)[genName];
gen.run({
  genUtils,
});
