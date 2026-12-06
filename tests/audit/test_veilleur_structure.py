import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("veilleur", ROOT / "scripts/veilleur-structure.py")
veilleur = importlib.util.module_from_spec(spec)
spec.loader.exec_module(veilleur)


class VeilleurTests(unittest.TestCase):
    def test_seif_320_6_present_dans_les_trois_langues(self):
        seifim = veilleur.load_sources(ROOT)["Orach_Chayim", 320]
        for suffix in ("", "-en", "-he"):
            page = ROOT / f"sources/shabbat/siman-320/niveau-1-base{suffix}.html"
            found = veilleur.detect_seifim(page.read_text(encoding="utf-8"), seifim)
            self.assertNotIn(6, {n for n, _ in found})

    def test_seif_tres_court_vocalise(self):
        source = ['מותר לסחוט לימוני"ש:']
        good = "<blockquote class='text-source'>מֻתָּר לִסְחוֹט לִימוֹנִי״שׁ.</blockquote>"
        self.assertEqual(veilleur.detect_seifim(good, source), [])
        self.assertEqual(veilleur.detect_seifim("<p>Séif 6</p>", source),
                         [(1, "seif_court_non_retrouve")])

    def test_groupement_et_entete_sans_lacune(self):
        source = ["הלכות נרות. ובו ב סעיפים: מצוה להדליק", "אסור לכבות"]
        body = '<div class="sacred-text">מצוה להדליק<br>אסור לכבות</div>'
        self.assertEqual(veilleur.detect_seifim(body, source), [])

    def test_une_citation_en_titre_ne_declenche_pas(self):
        body = "<h2>כבוד שבת קודש</h2>" + "<h2>Introduction</h2>" * 6
        self.assertEqual(veilleur.foreign_headings(body), (7, []))
        self.assertEqual(len(veilleur.foreign_headings("<h2>סיכום הסוגיא</h2>" * 6)[1]), 6)

    def test_lots_lamdan_corriges(self):
        for n in (308, 309, 310, 320):
            for suffix in ("", "-en"):
                page = ROOT / f"sources/shabbat/siman-{n}/niveau-2-lamdan{suffix}.html"
                html = page.read_text(encoding="utf-8")
                self.assertEqual(veilleur.foreign_headings(html), (17, []))
                self.assertIn("data-lamdan-lang", html)


if __name__ == "__main__":
    unittest.main()
