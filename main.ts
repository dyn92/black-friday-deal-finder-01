// DealHound's hand-in program (Node 22, standard library only).
//
// It takes the site in app/ and the screenshots in screenshots/ from beside
// this file, copies them into the output directory, and writes
// dossier.json there with the vendored make.fun library. The library reads
// the copied files and produces the exact summary the scorer compares
// against, so this program must not add, drop or rewrite anything on the
// way through. Run it twice and the bytes come out the same both times.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from an empty output directory so a stale file from an earlier run
// can never survive into this one.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(here, "app"), join(out, "app"), { recursive: true });

const shots = join(here, "screenshots");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(shots)) {
  cpSync(shots, join(out, "screenshots"), { recursive: true });
}

// The caps match the gate's own limits: at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all; the
// dossier text at most 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
