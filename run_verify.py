#!/usr/bin/env python3
"""run_verify.py — 干净复跑一遍，把命令/退出码/末行结论串写入 05_license/verify_log.txt。"""
import os, subprocess, pathlib, sys, datetime

root = pathlib.Path(__file__).resolve().parent
os.chdir(root)

# Clean previous artifacts
import shutil
for p in [root/"trajectory/shots"]:
    if p.exists(): shutil.rmtree(p)
for p in (root/"evidence").glob("*.png"): p.unlink()
for p in (root/"evidence").glob("*.json"): p.unlink()

lines = [f"=== verify_log.txt · {datetime.datetime.now().isoformat(timespec='seconds')} ==="]

def run(cmd):
    lines.append(f"command: {' '.join(cmd)}")
    r = subprocess.run(cmd, capture_output=True, text=True)
    lines.append(r.stdout.rstrip())
    if r.stderr.strip(): lines.append("[stderr] " + r.stderr.rstrip())
    lines.append(f"exit_code={r.returncode}")
    lines.append("---")
    return r

run(["python3", "trajectory/record_trajectory.py", "src", "trajectory/shots"])
run(["git", "log", "--oneline"])
wc = run(["wc", "-l", "issues.csv"])
run(["ls", "bug_repro"])

# Copy shots back to evidence/
shutil.copytree(root/"trajectory/shots", root/"evidence", dirs_exist_ok=True)

# Final conclusion: parse record last line
last = [l for l in lines if "RESULT: PASS" in l]
lines.append("FINAL: " + (last[-1] if last else "RESULT: FAIL"))

(root/"05_license/verify_log.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines[-6:]))
sys.exit(0 if last else 1)
