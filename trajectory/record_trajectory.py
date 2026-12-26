"""record_trajectory.py — 无头跑一遍游戏，把每步截图 + 事件日志落盘。"""
import json, os, sys, time, pathlib, threading, http.server, socketserver
from playwright.sync_api import sync_playwright

if len(sys.argv) != 3:
    print("usage: python3 record_trajectory.py <src_dir> <out_dir>")
    sys.exit(2)
src_dir = pathlib.Path(sys.argv[1]).resolve()
out_dir = pathlib.Path(sys.argv[2]).resolve()
out_dir.mkdir(parents=True, exist_ok=True)

events = []
t0 = time.time()
def ts(): return round(time.time() - t0, 3)

os.chdir(src_dir)
httpd = socketserver.TCPServer(("127.0.0.1", 0), http.server.SimpleHTTPRequestHandler)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()

with sync_playwright() as p:
    exe = os.path.expanduser("~/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome")
    browser = p.chromium.launch(executable_path=exe)
    page = browser.new_page(viewport={"width": 900, "height": 560})
    page.on("console", lambda msg: events.append({"t": ts(), "kind": "console", "text": msg.text}))
    page.on("pageerror", lambda e: events.append({"t": ts(), "kind": "pageerror", "text": str(e)}))
    page.goto(f"http://127.0.0.1:{port}/index.html")
    page.wait_for_timeout(400)
    events.append({"t": ts(), "kind": "action", "text": "page_goto"})
    page.screenshot(path=str(out_dir / "01_launch.png"))

    page.click("#btn_start"); events.append({"t": ts(), "kind": "action", "text": "click #btn_start"})
    page.wait_for_timeout(300)
    page.screenshot(path=str(out_dir / "02_after_start.png"))

    page.click("#btn_hint"); events.append({"t": ts(), "kind": "action", "text": "click #btn_hint (1st)"})
    page.wait_for_timeout(200)
    page.click("#btn_hint"); events.append({"t": ts(), "kind": "action", "text": "click #btn_hint (2nd — reproduce stuck)"})
    page.wait_for_timeout(200)
    page.screenshot(path=str(out_dir / "03_hint_stuck.png"))

    page.click("#btn_shop"); events.append({"t": ts(), "kind": "action", "text": "click #btn_shop"})
    page.wait_for_timeout(200)
    page.screenshot(path=str(out_dir / "04_shop.png"))

    page.click("#btn_buy_pkg"); events.append({"t": ts(), "kind": "action", "text": "click #btn_buy_pkg (1st — insufficient)"})
    page.wait_for_timeout(250)
    page.click("#btn_buy_pkg"); events.append({"t": ts(), "kind": "action", "text": "click #btn_buy_pkg (2nd — B07 duplicate)"})
    page.wait_for_timeout(400)
    page.screenshot(path=str(out_dir / "05_pay_result.png"))

    page.click("#btn_watch_ad"); events.append({"t": ts(), "kind": "action", "text": "click #btn_watch_ad"})
    page.wait_for_timeout(300)
    page.screenshot(path=str(out_dir / "06_after_ad.png"))

    final_state = page.evaluate("window.__SHANHU__ && window.__SHANHU__.state")
    ledger = page.evaluate("window.__SHANHU__ && window.__SHANHU__.MockPay.ledger")
    browser.close()

httpd.shutdown()
(out_dir / "events.json").write_text(json.dumps(events, indent=2, ensure_ascii=False))
(out_dir / "final_state.json").write_text(json.dumps(final_state, indent=2, ensure_ascii=False))
(out_dir / "pay_ledger.json").write_text(json.dumps(ledger, indent=2, ensure_ascii=False))
print(f"RESULT: PASS — trajectory recorded, {len(events)} events, {len(ledger or [])} ledger entries")
