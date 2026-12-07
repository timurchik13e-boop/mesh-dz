import json
import os
import subprocess
from datetime import datetime, timezone, timedelta

MSK = timezone(timedelta(hours=3))
STATE_FILE = ".bell_state.json"


def to_minutes(hhmm: str) -> int:
    h, m = map(int, hhmm.split(":"))
    return h * 60 + m


def load_state(today_str: str) -> set:
    try:
        with open(STATE_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        if data.get("date") == today_str and isinstance(data.get("sent"), list):
            return set(data["sent"])
    except Exception:
        pass
    return set()


def save_state(today_str: str, sent: set) -> None:
    try:
        with open(STATE_FILE, "w", encoding="utf-8") as f:
            json.dump({"date": today_str, "sent": sorted(sent)}, f, ensure_ascii=False)
    except Exception as e:
        print("Warning: could not save state:", e)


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
        tue = schedule["days"][1]
        l1, l2 = tue["lessons"][0], tue["lessons"][1]
        br = to_minutes(l2["start"]) - to_minutes(l1["end"])
        msg = (
            "☁️ <b>Уведомления о следующем уроке исправлены!</b> <i>(проверка GitHub Actions)</i>\n\n"
            f"➡️ <b>Пример (Вт):</b> {l2['num']} урок — {l2['subject']}\n"
            f"🚪 <b>Кабинет:</b> № {l2['room']}\n"
            f"⏰ <b>Начало:</b> {l2['start']} (перемена {br} мин)\n\n"
            "Теперь бот проверяет расписание каждые 5 минут (Пн–Пт, 08:00–16:55 МСК) без дублей.\n\n"
            "@tizuuk владелец"
        )
        send_telegram(token, chat_id, msg, site_url)
        return

    now_msk = datetime.now(MSK)
    today_str = now_msk.strftime("%Y-%m-%d")
    wd = now_msk.isoweekday()  # 1=Mon .. 5=Fri
    if wd < 1 or wd > 5:
        print(f"Weekend (weekday={wd}), skipping.")
        return

    day = next((d for d in schedule["days"] if d["weekday"] == wd), None)
    if not day:
        return

    now_min = now_msk.hour * 60 + now_msk.minute
    sent = load_state(today_str)
    print(f"MSK now: {now_msk.strftime('%Y-%m-%d %H:%M')} (weekday={wd}, min={now_min}), sent={sorted(sent)}")

    # Build list of bell events: (key, target_min, message_html)
    events = []
    first = day["lessons"][0]
    first_target = to_minutes(first["start"]) - 10
    events.append((
        f"{first_target // 60:02d}:{first_target % 60:02d}",
        first_target,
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
        key = cur["end"]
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
        events.append((key, end_min, msg))

    # Match the closest unsent bell event within [-2, +20] min (handles GitHub Actions jitter reliably)
    matched = None
    best_diff = 999
    for key, target_min, msg in events:
        if key in sent:
            continue
        diff = now_min - target_min
        if -2 <= diff <= 20 and abs(diff) < best_diff:
            best_diff = abs(diff)
            matched = (key, target_min, msg)

    if matched:
        key, target_min, msg = matched
        print(f"Matched bell {key} (diff={now_min - target_min}m)")
        send_telegram(token, chat_id, msg, site_url)
        sent.add(key)
        save_state(today_str, sent)
    else:
        print("No unsent bell event matched current time.")
        save_state(today_str, sent)


if __name__ == "__main__":
    main()
