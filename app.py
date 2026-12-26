# FERMA O'YINI: SERVER (o'yinning "miyasi")
# Tanga, ekin va vaqt hisobini shu fayl yuritadi.
import json
import os
import random
import time

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
app.json.sort_keys = False   # ekinlar biz yozgan tartibda tursin
FAYL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "saqlash.json")
KATAKLAR_SONI = 16

# urug = urug' narxi, sotish = sotish narxi, vaqt = necha soniyada pishadi
EKINLAR = {
    "sabzi":     {"nomi": "Sabzi",        "belgi": "🥕", "urug": 5,  "sotish": 12,  "vaqt": 20,  "tajriba": 5,  "daraja": 1},
    "kartoshka": {"nomi": "Kartoshka",    "belgi": "🥔", "urug": 7,  "sotish": 17,  "vaqt": 30,  "tajriba": 7,  "daraja": 1},
    "bugdoy":    {"nomi": "Bug‘doy",      "belgi": "🌾", "urug": 8,  "sotish": 20,  "vaqt": 35,  "tajriba": 8,  "daraja": 2},
    "piyoz":     {"nomi": "Piyoz",        "belgi": "🧅", "urug": 10, "sotish": 25,  "vaqt": 40,  "tajriba": 10, "daraja": 2},
    "pomidor":   {"nomi": "Pomidor",      "belgi": "🍅", "urug": 15, "sotish": 38,  "vaqt": 60,  "tajriba": 14, "daraja": 3},
    "karam":     {"nomi": "Karam",        "belgi": "🥬", "urug": 18, "sotish": 46,  "vaqt": 70,  "tajriba": 16, "daraja": 3},
    "makka":     {"nomi": "Makkajo‘xori", "belgi": "🌽", "urug": 25, "sotish": 65,  "vaqt": 90,  "tajriba": 22, "daraja": 4},
    "qulupnay":  {"nomi": "Qulupnay",     "belgi": "🍓", "urug": 30, "sotish": 80,  "vaqt": 100, "tajriba": 25, "daraja": 4},
    "qalampir":  {"nomi": "Qalampir",     "belgi": "🌶️", "urug": 35, "sotish": 95,  "vaqt": 120, "tajriba": 28, "daraja": 5},
    "tarvuz":    {"nomi": "Tarvuz",       "belgi": "🍉", "urug": 45, "sotish": 130, "vaqt": 150, "tajriba": 34, "daraja": 5},
}


def yangi_oyin():
    return {"tanga": 50, "tajriba": 0, "ombor": {}, "dala": [None] * KATAKLAR_SONI,
            "ishlar": {}, "uyqu": 0, "qurilma": [], "joylashuv": {}}


def yukla():
    if os.path.exists(FAYL):
        with open(FAYL, encoding="utf-8") as f:
            return {**yangi_oyin(), **json.load(f)}   # eski saqlash ham ishlaydi
    return yangi_oyin()


def saqla():
    with open(FAYL, "w", encoding="utf-8") as f:
        json.dump(oyin, f)


oyin = yukla()


def daraja():
    return 1 + oyin["tajriba"] // 50


def osish(katak):
    """0 = endi ekildi, 1 = pishdi. Sug'orilmasa o'smaydi."""
    if katak["sugorilgan"] is None:
        return 0
    otgan = time.time() - katak["sugorilgan"]
    return min(1, otgan / EKINLAR[katak["ekin"]]["vaqt"])


def hovli():
    """Har darajada hovli g‘arbga, shimolga va janubga kengayadi: [g‘arb, shimol, janub]."""
    k = min(daraja() - 1, 8) * 1.5
    return [-14 - k, -14 - k, 14 + k]


TOVUQ_TUXUM, TOVUQ_JOOJA, JOOJA_MAX = 60, 30, 12   # soniya, soniya, ko‘pi bilan jo‘ja


def tovuq_sikli():
    """Har bir tovuq 60 soniyada tuxum qo‘yadi, 30 soniyadan keyin jo‘ja ochiladi."""
    hozir = time.time()
    eski = oyin.get("tovuq_vaqt", [])
    vaqtlar = (eski + [hozir] * bor("tovuq"))[:bor("tovuq")]
    for i, t in enumerate(vaqtlar):
        if hozir - t >= TOVUQ_TUXUM + TOVUQ_JOOJA and bor("jooja") < JOOJA_MAX:
            qosh("jooja", 1)
            vaqtlar[i] = hozir
    if vaqtlar != eski:
        oyin["tovuq_vaqt"] = vaqtlar
        saqla()
    return [hozir - t for t in vaqtlar]


def javob(xato=None):
    """O'yinning hozirgi holatini brauzerga yuboradi."""
    dala = []
    for k in oyin["dala"]:
        if k is None:
            dala.append(None)
        else:
            dala.append({"ekin": k["ekin"], "sugorilgan": k["sugorilgan"] is not None, "osish": osish(k)})
    otgan = tovuq_sikli()
    return jsonify(xato=xato, joylashuv=oyin["joylashuv"], tovuq_otgan=otgan, hovli=hovli(), tanga=oyin["tanga"], tajriba=oyin["tajriba"], daraja=daraja(),
                   ombor=oyin["ombor"], dala=dala, ekinlar=EKINLAR,
                   mahsulot=MAHSULOT, joylar=JOYLAR, qurilma=oyin["qurilma"], qurnarx=QURILMA,
                   amallar={n: {"joy": a[0], "nomi": a[1], "narx": a[2], "toSiq": tekshir(n),
                                "qoldi": max(0, oyin["ishlar"][n]["tugash"] - time.time()) if n in oyin["ishlar"] else None}
                            for n, a in AMALLAR.items()})


def katak_raqami():
    """Brauzer yuborgan raqamni tekshiradi. Noto'g'ri bo'lsa None."""
    raqam = (request.get_json(silent=True) or {}).get("katak")
    if type(raqam) is int and 0 <= raqam < KATAKLAR_SONI:
        return raqam
    return None


@app.route("/")
def bosh_sahifa():
    return render_template("index.html")


@app.route("/api/holat", methods=["POST"])
def holat():
    return javob()


@app.route("/api/kirish", methods=["POST"])
def kirish():
    """O‘yinga har safar kirganda 100 tanga sovg‘a."""
    oyin["tanga"] += 100
    saqla()
    return javob()


@app.route("/api/ek", methods=["POST"])
def ek():
    raqam = katak_raqami()
    ekin = (request.get_json(silent=True) or {}).get("ekin")
    if raqam is None or ekin not in EKINLAR:
        return javob("Noto‘g‘ri buyruq")
    if oyin["dala"][raqam] is not None:
        return javob("Bu yer band")
    if daraja() < EKINLAR[ekin]["daraja"]:
        return javob("Bu ekin hali ochilmagan")
    if oyin["tanga"] < EKINLAR[ekin]["urug"]:
        return javob("Tanga yetmaydi")
    oyin["tanga"] -= EKINLAR[ekin]["urug"]
    oyin["dala"][raqam] = {"ekin": ekin, "sugorilgan": None}
    saqla()
    return javob()


@app.route("/api/sugor", methods=["POST"])
def sugor():
    raqam = katak_raqami()
    if raqam is None or oyin["dala"][raqam] is None:
        return javob("Bu yerda ekin yo‘q")
    if oyin["dala"][raqam]["sugorilgan"] is None:
        oyin["dala"][raqam]["sugorilgan"] = time.time()
        saqla()
    return javob()


@app.route("/api/yig", methods=["POST"])
def yig():
    raqam = katak_raqami()
    if raqam is None or oyin["dala"][raqam] is None:
        return javob("Bu yerda ekin yo‘q")
    katak = oyin["dala"][raqam]
    if osish(katak) < 1:
        return javob("Hali pishmagan")
    ekin = katak["ekin"]
    oyin["ombor"][ekin] = oyin["ombor"].get(ekin, 0) + 1
    oyin["tajriba"] += EKINLAR[ekin]["tajriba"]
    oyin["dala"][raqam] = None
    saqla()
    return javob()


@app.route("/api/sot", methods=["POST"])
def sot():
    """mahsulot berilsa bittasini, berilmasa hayvonlardan boshqa hammasini sotadi."""
    tanlov = (request.get_json(silent=True) or {}).get("mahsulot")
    if tanlov is not None and (tanlov.endswith("_d") or tanlov in ("ishchi", "xashak", "yer", "traktor", "shudgor", "urug", "kombayn") or tanlov not in MAHSULOT or not bor(tanlov)):
        return javob("Sotadigan narsa yo‘q")
    for nom in [tanlov] if tanlov else [n for n in oyin["ombor"] if n not in HAYVONLAR]:
        soni = 1 if tanlov else bor(nom)
        oyin["tanga"] += MAHSULOT[nom][1] * soni
        qosh(nom, -soni)
    saqla()
    return javob()


# ---------- Ferma joylari: baliq, tegirmon, tovuqxona, molxona ----------
# nomi, sotish narxi, belgi
MAHSULOT = {k: [v["nomi"], v["sotish"], v["belgi"]] for k, v in EKINLAR.items()}
MAHSULOT.update({"baliq": ["Baliq", 15, "🐟"], "laqqa": ["Laqqa baliq", 45, "🐡"], "un": ["Qop un", 75, "🛍️"],
                 "tuxum": ["Tuxum", 8, "🥚"], "jooja": ["Jo‘ja", 25, "🐥"], "tovuq": ["Tovuq", 90, "🐔"], "sut": ["Sut", 22, "🥛"],
                 "olma": ["Olma", 10, "🍎"], "anor": ["Anor", 18, "🔴"], "olma_d": ["Olma daraxti", 0, "🌳"], "anor_d": ["Anor daraxti", 0, "🌳"],
                 "ishchi": ["Ishchi", 0, "👷"], "ot": ["Ot", 220, "🐎"], "xashak": ["Xashak", 0, "🌾"], "yer": ["Yer", 0, "🟫"], "traktor": ["Traktor", 0, "🚜"], "shudgor": ["Shudgor", 0, "🟫"], "urug": ["Urug‘", 0, "🌱"], "kombayn": ["Kombayn", 0, "🚜"], "sigir": ["Sigir", 260, "🐄"], "novvos": ["Novvos", 170, "🐂"], "buqa": ["Buqa", 340, "🐃"], "qoy": ["Qo‘y", 150, "🐑"]})
JOYLAR = {"ombor": 1, "hovuz": 2, "tovuqxona": 3, "tegirmon": 4, "molxona": 5, "bog": 2, "otxona": 4, "maydon": 2}
HAYVONLAR = ("qoy", "tovuq", "jooja", "sigir", "novvos", "buqa", "olma_d", "anor_d", "ishchi", "ot", "xashak", "yer", "traktor", "shudgor", "urug", "kombayn")   # omborda emas, o‘z joyida turadi

# amal: (joy, tugma yozuvi, tanga, sarf, soniya, tajriba). soniya > 0 bo‘lsa, avval kutiladi
AMALLAR = {
    "ol_yer": ("maydon", "Yer sotib olish (dala kattalashadi)", 150, {}, 0, 0),
    "ol_traktor": ("maydon", "Traktor sotib olish", 180, {}, 0, 0),
    "ol_kombayn": ("maydon", "Kombayn sotib olish", 320, {}, 0, 0),
    "haydash": ("maydon", "Yerni chopish / haydash", 0, {}, 0, 5),
    "urug": ("maydon", "Urug‘ sepish", 30, {"shudgor": 1}, 0, 3),
    "ekish": ("maydon", "Sug‘orish, pishgach o‘rish", 0, {"urug": 1}, 45, 20),
    "xashak": ("otxona", "Xashak buyurtma (6 bog‘)", 30, {}, 0, 0),
    "ol_ot": ("otxona", "Ot sotib olish", 250, {}, 0, 0),
    "ot_yem": ("otxona", "Otga xashak berish (+30 tanga)", 0, {"xashak": 1}, 40, 15),
    "ol_ishchi": ("ombor", "Ishchi yollash", 500, {}, 0, 0),
    "baliq":   ("hovuz", "Qarmoq tashlash", 0, {}, 8, 6),
    "un":      ("tegirmon", "Un tortish (2 bug‘doy)", 0, {"bugdoy": 2}, 8, 12),
    "ek_olma": ("bog", "Olma ko‘chati ekish", 40, {}, 0, 0),
    "olma":    ("bog", "Olma terish (3 ta)", 0, {}, 30, 8),
    "ek_anor": ("bog", "Anor ko‘chati ekish", 70, {}, 0, 0),
    "anor":    ("bog", "Anor terish (3 ta)", 0, {}, 45, 12),
    "ol_tovuq": ("tovuqxona", "Tovuq sotib olish", 60, {}, 0, 0),
    "tuxum":   ("tovuqxona", "Don berish, tuxum olish", 4, {}, 40, 6),
    "inkub":   ("tovuqxona", "Tuxum bostirish (jo‘ja)", 0, {"tuxum": 1}, 45, 8),
    "ostir":   ("tovuqxona", "Jo‘jani tovuq qilish", 5, {"jooja": 1}, 60, 10),
    "ol_sigir": ("molxona", "Sigir sotib olish", 200, {}, 0, 0),
    "ol_novvos": ("molxona", "Novvos sotib olish", 120, {}, 0, 0),
    "ol_qoy": ("molxona", "Qo‘y sotib olish", 100, {}, 0, 0),
    "sut":     ("molxona", "Xashak berib sut sog‘ish", 0, {"xashak": 1}, 60, 10),
    "boqish":  ("molxona", "Novvosni buqa qilib boqish", 30, {"novvos": 1}, 100, 20),
    "nasl":    ("molxona", "Ko‘paytirish (sigir + buqa)", 40, {}, 120, 25),
}


def bor(nom):
    return oyin["ombor"].get(nom, 0)


def qosh(nom, soni):
    oyin["ombor"][nom] = bor(nom) + soni
    if oyin["ombor"][nom] <= 0:
        del oyin["ombor"][nom]


def tekshir(nom):
    """Amalni hozir boshlab bo‘lmasa, sababini qaytaradi."""
    joy, _, narx, sarf, _, _ = AMALLAR[nom]
    if daraja() < JOYLAR[joy]:
        return "Bu joy hali qulflangan"
    if oyin["tanga"] < narx:
        return "Tanga yetmaydi"
    for m, n in sarf.items():
        if bor(m) < n:
            return f"Yetmaydi: {MAHSULOT[m][0]} ({n} ta kerak)"
    if nom == "tuxum" and not bor("tovuq"):
        return "Avval tovuq kerak"
    if nom == "sut" and not bor("sigir"):
        return "Avval sigir kerak"
    if nom == "nasl" and not (bor("sigir") and bor("buqa")):
        return "Sigir va buqa kerak"
    if nom == "ol_yer" and bor("yer") >= 8:
        return "Dala eng katta bo‘ldi"
    if nom == "ol_traktor" and bor("traktor"):
        return "Traktor bor"
    if nom == "haydash":
        if not bor("yer"):
            return "Avval yer oling"
        if bor("shudgor") or bor("urug") or "ekish" in oyin["ishlar"]:
            return "Yer haydalgan"
    if nom in ("haydash", "urug") and bor("yer") >= 3 and not bor("traktor"):
        return "Katta dalaga traktor kerak"
    if nom == "ol_kombayn" and bor("kombayn"):
        return "Kombayn bor"
    if nom == "ot_yem" and not bor("ot"):
        return "Avval ot kerak"
    if nom == "ol_ishchi" and bor("ishchi"):
        return "Ishchi yollangan"
    if nom in ("olma", "anor") and not bor(nom + "_d"):
        return "Avval ko‘chat eking"
    if nom.startswith("ek_") and bor(nom[3:] + "_d"):
        return "Daraxt ekilgan"
    return None


@app.route("/api/amal", methods=["POST"])
def amal():
    nom = (request.get_json(silent=True) or {}).get("nom")
    if nom not in AMALLAR:
        return javob("Noto‘g‘ri buyruq")
    _, _, narx, sarf, vaqt, xp = AMALLAR[nom]
    ish = oyin["ishlar"].get(nom)
    if ish:                                   # tayyor bo‘lsa, natijani olamiz
        if time.time() < ish["tugash"]:
            return javob("Hali tayyor emas")
        if nom == "ekish" and ish["soni"] >= 3 and not bor("kombayn"):
            return javob("Katta dalani o‘rishga kombayn kerak")
        del oyin["ishlar"][nom]
        if nom == "baliq":
            qosh("laqqa" if random.random() < .2 else "baliq", 1)
        elif nom == "nasl":
            qosh(random.choice(["sigir", "novvos"]), 1)
        elif nom in ("tuxum", "sut"):
            qosh(nom, ish["soni"])
        elif nom == "ekish":
            qosh("bugdoy", 6 * ish["soni"])
        elif nom == "ot_yem":
            oyin["tanga"] += 30
        elif nom in ("olma", "anor"):
            qosh(nom, 3)
        else:
            qosh({"un": "un", "inkub": "jooja", "ostir": "tovuq", "boqish": "buqa"}[nom], 1)
        oyin["tajriba"] += xp
    else:                                     # yangi ish boshlaymiz
        xato = tekshir(nom)
        if xato:
            return javob(xato)
        oyin["tanga"] -= narx
        for m, n in sarf.items():
            qosh(m, -n)
        if vaqt:
            soni = bor({"tuxum": "tovuq", "ekish": "yer"}.get(nom, "sigir"))
            oyin["ishlar"][nom] = {"tugash": time.time() + vaqt, "soni": soni}
        else:
            if nom in ("haydash", "urug"):
                qosh("shudgor" if nom == "haydash" else "urug", 1)
                oyin["tajriba"] += xp
            elif nom == "xashak":
                qosh("xashak", 6)
            else:
                qosh(nom[3:] + ("_d" if nom.startswith("ek_") else ""), 1)
    saqla()
    return javob()


@app.route("/api/uxla", methods=["POST"])
def uxla():
    """Uxlaganda barcha ishlar 60 soniyaga tezlashadi (ko‘pi bilan 100 soniyada bir marta)."""
    if time.time() - oyin["uyqu"] >= 100:
        oyin["uyqu"] = time.time()
        for ish in oyin["ishlar"].values():
            ish["tugash"] -= 60
        for k in oyin["dala"]:
            if k and k["sugorilgan"] is not None:
                k["sugorilgan"] -= 60
        saqla()
    return javob()


# ---------- Qurilish: o‘yinchi o‘zi joylaydigan bezak binolar ----------
QURILMA = {"molxona": ["🐄 Molxona", 120], "tovuqxona": ["🐔 Tovuqxona", 60], "otxona": ["🐎 Otxona", 100],
           "sori": ["🍵 So‘ri", 50], "daraxt": ["🌳 Daraxt", 15], "gul": ["🌷 Gulzor", 8],
           "devor": ["🧱 Devor bo‘lagi", 5], "chiroq": ["💡 Chiroq", 20]}


@app.route("/api/qur", methods=["POST"])
def qur():
    d = request.get_json(silent=True) or {}
    tur, x, z, burish = d.get("tur"), d.get("x"), d.get("z"), d.get("b")
    if tur not in QURILMA or not all(isinstance(n, (int, float)) for n in (x, z)) or burish not in (0, 1, 2, 3):
        return javob("Noto‘g‘ri buyruq")
    garb, shimol, janub = hovli()
    if not (garb < x <= 8.5 and shimol < z < janub) or (abs(x) < 6.8 and abs(z) < 6.8):
        return javob("Bu yerga qurib bo‘lmaydi")
    if len(oyin["qurilma"]) >= 200:
        return javob("Joy to‘ldi")
    if oyin["tanga"] < QURILMA[tur][1]:
        return javob("Tanga yetmaydi")
    oyin["tanga"] -= QURILMA[tur][1]
    oyin["qurilma"].append({"tur": tur, "x": x, "z": z, "b": burish})
    saqla()
    return javob()


# nomi: (markaz x, markaz z, yarim eni, yarim bo‘yi)
BINOLAR = {"uy": (-3, -11.6, 2.6, 2.3), "ombor": (4.2, -11.8, 3.8, 2.5), "tovuqxona": (-6.6, 11.5, 1.8, 2.4),
           "molxona": (-11, 11, 3, 3.4), "otxona": (-2, 12, 2.9, 1.8), "sori": (6.6, 12.3, 1.8, 1.5)}


@app.route("/api/kochir", methods=["POST"])
def kochir():
    """Uylarni va qurilgan narsalarni bepul ko‘chiradi. nom = bino nomi yoki i = qurilgan narsa raqami."""
    d = request.get_json(silent=True) or {}
    nom, i, x, z = d.get("nom"), d.get("i"), d.get("x"), d.get("z")
    if not all(isinstance(n, (int, float)) for n in (x, z)):
        return javob("Noto‘g‘ri buyruq")
    if isinstance(nom, str) and nom in BINOLAR:
        cx, cz, a, b = BINOLAR[nom]
    elif type(i) is int and 0 <= i < len(oyin["qurilma"]):
        cx, cz, a, b = None, None, 0, 0
    else:
        return javob("Bunday narsa yo‘q")
    garb, shimol, janub = hovli()
    if not (garb <= x - a and x + a <= 8.6 and shimol - .8 <= z - b and z + b <= janub + .8):
        return javob("Bu yer hovlidan tashqarida")
    if x - a < 6.8 and x + a > -6.8 and z - b < 6.8 and z + b > -6.8:
        return javob("Dala ustiga qo‘yib bo‘lmaydi")
    if cx is None:
        oyin["qurilma"][i].update(x=x, z=z)
    else:
        oyin["joylashuv"][nom] = [x - cx, z - cz]
    saqla()
    return javob()


@app.route("/api/buz", methods=["POST"])
def buz():
    """Qurilgan narsani olib tashlaydi, narxining yarmi qaytadi."""
    i = (request.get_json(silent=True) or {}).get("i")
    if not isinstance(i, int) or not 0 <= i < len(oyin["qurilma"]):
        return javob("Bunday narsa yo‘q")
    oyin["tanga"] += QURILMA[oyin["qurilma"].pop(i)["tur"]][1] // 2
    saqla()
    return javob()


if __name__ == "__main__":
    app.run(debug=True)
