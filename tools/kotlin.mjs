import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync, copyFileSync } from "node:fs";
import { join, resolve } from "node:path";

const isWin = process.platform === "win32";
const home = process.env.KOTLIN_HOME || (process.env.IDEA_HOME && join(process.env.IDEA_HOME, "plugins", "Kotlin", "kotlinc"));
if (!home || !existsSync(join(home, "lib", "kotlin-stdlib-js.klib"))) {
  throw new Error("Point IDEA_HOME at IntelliJ IDEA or KOTLIN_HOME at its bundled plugins/Kotlin/kotlinc");
}
const out = resolve(".build"), ir = join(out, "ir"), js = join(out, "js"), moduleDir = resolve("src/engine");
for (const f of [out, ir, js, moduleDir]) mkdirSync(f, {recursive:true});
const tool = (name, args) => {
  const cmd = join(home, "bin", name + (isWin ? ".bat" : ""));
  if (!isWin) return execFileSync(cmd, args, {stdio:"inherit"});
  const quoted = [cmd, ...args].map(s => {
    if (/[%!&|"<>`^\r\n]/.test(s)) throw new Error("Use a plain checkout path without shell metacharacters.");
    return '"' + s + '"';
  }).join(" ");
  execFileSync(process.env.ComSpec || "cmd.exe", ["/d","/s","/c", '"' + quoted + '"'], {windowsVerbatimArguments:true,stdio:"inherit"});
};
const lib = join(home,"lib","kotlin-stdlib-js.klib");
const jar = join(out, "judge.jar");
tool("kotlinc", ["flight/Flight.kt", "test/Judge.kt","-include-runtime","-Werror","-d",jar]);
execFileSync("java", ["-jar", jar, join(out, "jvm.ndjson")], {stdio:"inherit"});
tool("kotlinc-js", ["flight/Flight.kt", "flight/Bridge.kt", "-Werror", "-Xir-produce-klib-file", "-libraries",lib,"-ir-output-name","flight","-ir-output-dir",ir]);
tool("kotlinc-js", ["-Werror", "-Xir-produce-js", "-Xir-dce","-Xinclude="+join(ir,"flight.klib"),"-target","es2015","-module-kind","es","-libraries",lib,"-ir-output-name","flight","-ir-output-dir",js]);
copyFileSync(join(js,"flight.mjs"), join(moduleDir,"flight.mjs"));
