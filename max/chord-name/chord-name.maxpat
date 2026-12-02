{
  "patcher": {
    "fileversion": 1,
    "appversion": { "major": 9, "minor": 0, "revision": 0, "architecture": "x64", "modernui": 1 },
    "classnamespace": "box",
    "rect": [100.0, 100.0, 640.0, 420.0],
    "openinpresentation": 1,
    "default_fontsize": 10.0,
    "default_fontname": "Ableton Sans Medium",
    "boxes": [
      {
        "box": {
          "id": "obj-midiin",
          "maxclass": "newobj",
          "text": "midiin",
          "numinlets": 1,
          "numoutlets": 1,
          "outlettype": ["int"],
          "patching_rect": [30.0, 30.0, 45.0, 20.0]
        }
      },
      {
        "box": {
          "id": "obj-midiout",
          "maxclass": "newobj",
          "text": "midiout",
          "numinlets": 1,
          "numoutlets": 0,
          "patching_rect": [30.0, 80.0, 52.0, 20.0]
        }
      },
      {
        "box": {
          "id": "obj-midiparse",
          "maxclass": "newobj",
          "text": "midiparse",
          "numinlets": 1,
          "numoutlets": 8,
          "outlettype": ["", "", "", "int", "int", "", "int", ""],
          "patching_rect": [160.0, 80.0, 92.0, 20.0]
        }
      },
      {
        "box": {
          "id": "obj-v8",
          "maxclass": "newobj",
          "text": "v8 chord-name.js",
          "numinlets": 1,
          "numoutlets": 2,
          "outlettype": ["", ""],
          "patching_rect": [160.0, 130.0, 100.0, 20.0]
        }
      },
      {
        "box": {
          "id": "obj-clear",
          "maxclass": "message",
          "text": "clear",
          "numinlets": 2,
          "numoutlets": 1,
          "outlettype": [""],
          "patching_rect": [280.0, 100.0, 37.0, 20.0],
          "presentation": 1,
          "presentation_rect": [8.0, 140.0, 37.0, 18.0]
        }
      },
      {
        "box": {
          "id": "obj-chord",
          "maxclass": "comment",
          "text": "-",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 40.0,
          "fontname": "Ableton Sans Bold",
          "ignoreclick": 1,
          "patching_rect": [160.0, 190.0, 180.0, 51.0],
          "presentation": 1,
          "presentation_rect": [8.0, 30.0, 200.0, 51.0]
        }
      },
      {
        "box": {
          "id": "obj-notes",
          "maxclass": "comment",
          "text": "-",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 12.0,
          "ignoreclick": 1,
          "patching_rect": [360.0, 190.0, 180.0, 20.0],
          "presentation": 1,
          "presentation_rect": [8.0, 90.0, 200.0, 20.0]
        }
      },
      {
        "box": {
          "id": "obj-title",
          "maxclass": "comment",
          "text": "Chord",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 10.0,
          "patching_rect": [360.0, 30.0, 60.0, 18.0],
          "presentation": 1,
          "presentation_rect": [8.0, 8.0, 60.0, 18.0]
        }
      }
    ],
    "lines": [
      { "patchline": { "source": ["obj-midiin", 0], "destination": ["obj-midiout", 0] } },
      { "patchline": { "source": ["obj-midiin", 0], "destination": ["obj-midiparse", 0] } },
      { "patchline": { "source": ["obj-midiparse", 0], "destination": ["obj-v8", 0] } },
      { "patchline": { "source": ["obj-clear", 0], "destination": ["obj-v8", 0] } },
      { "patchline": { "source": ["obj-v8", 0], "destination": ["obj-chord", 0] } },
      { "patchline": { "source": ["obj-v8", 1], "destination": ["obj-notes", 0] } }
    ]
  }
}
