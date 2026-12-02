import sys
import unittest
from pathlib import Path
from copy import deepcopy
from render_track import project_view, TRACK_SCRIPTS
from render_ui import validate, render, ASSETS
sys.path.insert(0,str(TRACK_SCRIPTS))
from test_checkpoint import fixture, HEAD, PC

class RendererConsumer(unittest.TestCase):
    def test_development_context_and_original_views(self):
        data=fixture()
        original=deepcopy(data)
        view=project_view(data,"Projekt","Track",PC,HEAD,work_context="DEVELOPMENT")
        self.assertEqual(len(view["views"]),7)
        self.assertEqual(view["companion"]["work_context"],"DEVELOPMENT")
        self.assertTrue(view["companion"]["source_bound"])
        self.assertTrue(any(a["id"]=="causal-review" for a in view["actions"]))
        validate(view)
        self.assertEqual(data,original)
    def test_stale_source_not_bound(self):
        v=project_view(fixture(),"Projekt","Track",PC,"a"*40)
        self.assertFalse(v["companion"]["source_bound"])
        self.assertEqual(v["companion"]["work_context"],"SIMULATION")
        self.assertFalse(any(a["id"]=="causal-review" for a in v["actions"]))
    def test_execution_rejected(self):
        v=project_view(fixture(),"Projekt","Track",PC,HEAD)
        v["companion"]["work_context"]="EXECUTION"
        with self.assertRaises(ValueError):
            validate(v)
    def test_real_html_contains_context_action(self):
        v=project_view(fixture(),"Projekt","Track",PC,HEAD,work_context="DEVELOPMENT")
        html=render(v,(ASSETS/"ui-template.html").read_text(encoding="utf-8"))
        self.assertIn("data-daemon-intent",html)
        self.assertIn("LOCAL_UI_TEST",html)
        self.assertIn("DEVELOPMENT",html)
        self.assertNotIn("__SCEERI_COMPANION__",html)
