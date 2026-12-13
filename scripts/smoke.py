#!/usr/bin/env python3
"""Smoke test: abre o opencode num pty com o plugin carregado e verifica que o HUD aparece.

Uso: python3 scripts/smoke.py   (requer `opencode` no PATH; usa config isolada, não toca a sua)
"""
import fcntl, os, pty, re, select, shutil, struct, sys, tempfile, termios, time, json

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = tempfile.mkdtemp(prefix="oc-hud-smoke-")
# Testa uma cópia SEM node_modules, como numa instalação real: com node_modules o plugin
# importaria o solid-js de servidor (não reativo) e esconderia erros de resolução.
plugin = os.path.join(cfg, "plugin")
shutil.copytree(REPO, plugin, ignore=shutil.ignore_patterns("node_modules", ".git", "docs"))
json.dump({"plugins": [plugin]}, open(os.path.join(cfg, "cli.json"), "w"))
json.dump({}, open(os.path.join(cfg, "opencode.json"), "w"))

pid, fd = pty.fork()
if pid == 0:
    os.environ["OPENCODE_CONFIG_DIR"] = cfg
    os.environ["TERM"] = "xterm-256color"
    os.chdir(cfg)
    os.execvp("opencode", ["opencode", "--standalone", "--log-level", "error"])
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", 40, 200, 0, 0))

buf, end = b"", time.time() + 10
while time.time() < end:
    r, _, _ = select.select([fd], [], [], 0.5)
    if r:
        try:
            buf += os.read(fd, 65536)
        except OSError:
            break
os.kill(pid, 9)
shutil.rmtree(cfg, ignore_errors=True)

screen = re.sub(rb"\x1b\[[0-9;?]*[a-zA-Z]|\x1b\][^\x07]*\x07", b" ", buf).decode("utf-8", "ignore")
ok = True
if "Plugin failed" in screen:
    print("FALHOU: opencode reportou 'Plugin failed'"); ok = False
if not re.search(r"✍\s+\S+.*idle", screen):
    print("FALHOU: HUD não apareceu na tela"); ok = False
print("OK: HUD renderizado" if ok else "")
sys.exit(0 if ok else 1)
