# Ekonomik takvim ve altin manseti: sitenin yanina takvim.json ve haber.json yazar. Biri alinamazsa digeri yine yazilir.
import json, sys, time, urllib.request
def al(u):
    for i in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read().decode()
        except Exception:
            if i == 2: raise
            time.sleep(20 * (i + 1))
def dene(ad, f):
    try:
        json.dump(f(), open(sys.argv[1] + "/" + ad, "w"), ensure_ascii=False); print(ad, "tamam")
    except Exception as e:
        print(ad, "alinamadi:", e)
G = "https://news.google.com/rss/search?q="
dene("takvim.json", lambda: json.loads(al("https://nfs.faireconomy.media/ff_calendar_thisweek.json")))
dene("haber.json", lambda: {"tr": al(G + "alt%C4%B1n+Fed+when:1d&hl=tr&gl=TR&ceid=TR:tr"), "en": al(G + "gold+price+(Fed+OR+dollar+OR+yields)+when:1d&hl=en-US&gl=US&ceid=US:en")})
