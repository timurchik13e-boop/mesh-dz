import json
import os
import subprocess
from datetime import datetime, timezone, timedelta

MSK = timezone(timedelta(hours=3))


def to_minutes(hhmm: str) -> int:
    h, m = map(int, hhmm.split(":"))
    return h * 60 + m


def send_telegram(token: str, chat_id: str, text: str, site_url: str) -> None:
    payload = {
        "chat_id": chat_id,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }
    if site_url.startswith("https://"):
        payload["reply_markup"] = {
            "inline_keyboard": [
                [
                    {
                        "text": "📅 Открыть расписание",
                        "web_app": {"url": f"{site_url.rstrip('/')}/?tab=schedule"},
                    }
                ]
            ]
        }
    res = subprocess.run(
        [
            "curl", "-4", "-fsS",
            "--retry", "4", "--retry-delay", "2", "--retry-all-errors",
            "-X", "POST",
            f"https://api.telegram.org/bot{token}/sendMessage",
            "-H", "Content-Type: application/json; charset=utf-8",
            "-d", json.dumps(payload, ensure_ascii=False),
        ],
        capture_output=True,
        text=True,
        timeout=45,
    )
    print("Telegram response:", res.stdout)
    if res.returncode != 0:
        print("Telegram stderr:", res.stderr)
        raise SystemExit(res.returncode)


def main() -> None:
    token = os.environ["TG_BOT_TOKEN"].strip()
    chat_id = os.environ["TG_CHAT_ID"].strip()
    site_url = os.environ.get("SITE_URL", "https://timurchik13e-boop.github.io/mesh-dz").strip()
    test_mode = os.environ.get("TEST_MODE", "0") == "1"

    with open("data/schedule.json", "r", encoding="utf-8") as f:
        schedule = json.load(f)

    if test_mode:
        mon = schedule["days"][0]
        l1, l2 = mon["lessons"][2], mon["lessons"][3]
        br = to_minutes(l2["start"]) - to_minutes(l1["end"])
        msg = (
            "☁️ <b>Облачные уведомления работают!</b> <i>(тест из GitHub Actions)</i>\n\n"
            f"➡️ <b>Следующий:</b> {l2['num']} урок — {l2['subject']}\n"
            f"🚪 <b>Кабинет:</b> № {l2['room']}\n"
            f"⏰ <b>Начало:</b> {l2['start']} (перемена {br} мин)\n\n"
            "@tizuuk владелец"
        )
        send_telegram(token, chat_id, msg, site_url)
        return

    now_msk = datetime.now(MSK)
    wd = now_msk.isoweekday()  # 1=Mon .. 5=Fri
    if wd < 1 or wd > 5:
        print(f"Weekend (weekday={wd}), skipping.")
        return

    day = next((d for d in schedule["days"] if d["weekday"] == wd), None)
    if not day:
        return

    now_min = now_msk.hour * 60 + now_msk.minute
    print(f"MSK now: {now_msk.strftime('%Y-%m-%d %H:%M')} (weekday={wd}, min={now_min})")

    # Build list of bell events: (target_min, message_html)
    events = []
    first = day["lessons"][0]
    events.append((
        to_minutes(first["start"]) - 10,
        (
            "🌅 <b>Скоро 1 урок!</b>\n\n"
            f"📚 <b>{first['num']} урок — {first['subject']}</b>\n"
            f"🚪 <b>Кабинет:</b> № {first['room']}\n"
            f"⏰ <b>Начало:</b> {first['start']}\n\n"
            "@tizuuk владелец"
        ),
    ))

    for i, cur in enumerate(day["lessons"]):
        end_min = to_minutes(cur["end"])
        if i + 1 < len(day["lessons"]):
            nxt = day["lessons"][i + 1]
            br = to_minutes(nxt["start"]) - end_min
            extra = " <i>(внеурочная)</i>" if nxt.get("extra") else ""
            msg = (
                f"🔔 <b>{cur['num']} урок закончился!</b>\n\n"
                f"➡️ <b>Следующий:</b> {nxt['num']} урок — {nxt['subject']}{extra}\n"
                f"🚪 <b>Кабинет:</b> № {nxt['room']}\n"
                f"⏰ <b>Начало:</b> {nxt['start']} (перемена {br} мин)\n\n"
                "@tizuuk владелец"
            )
        else:
            msg = (
                "🎉 <b>Уроки на сегодня закончились!</b>\n"
                f"Последний урок ({cur['subject']}) завершён.\n\n"
                "@tizuuk владелец"
            )
        events.append((end_min, msg))

    # Match the closest bell event within [-3, +18] min (absorbs GitHub Actions cron jitter)
    matched = None
    best_diff = 999
    for target_min, msg in events:
        diff = now_min - target_min
        if -3 <= diff <= 18 and abs(diff) < best_diff:
            best_diff = abs(diff)
            matched = (target_min, msg)

    if matched:
        print(f"Matched bell at {matched[0] // 60:02d}:{matched[0] % 60:02d} (diff={now_min - matched[0]}m)")
        send_telegram(token, chat_id, matched[1], site_url)
    else:
        print("No bell event matched current time.")


if __name__ == "__main__":
    main()
