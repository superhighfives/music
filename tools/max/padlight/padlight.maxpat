{
  "patcher": {
    "fileversion": 1,
    "appversion": {
      "major": 9,
      "minor": 0,
      "revision": 0,
      "architecture": "x64",
      "modernui": 1
    },
    "classnamespace": "box",
    "rect": [
      100.0,
      100.0,
      640.0,
      420.0
    ],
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
          "outlettype": [
            "int"
          ],
          "patching_rect": [
            30.0,
            30.0,
            45.0,
            20.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-thisdevice",
          "maxclass": "newobj",
          "text": "live.thisdevice",
          "numinlets": 1,
          "numoutlets": 3,
          "outlettype": [
            "bang",
            "int",
            "int"
          ],
          "patching_rect": [
            160.0,
            80.0,
            85.0,
            20.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-v8",
          "maxclass": "newobj",
          "text": "v8 padlight.js",
          "numinlets": 1,
          "numoutlets": 3,
          "outlettype": [
            "",
            "",
            ""
          ],
          "patching_rect": [
            160.0,
            130.0,
            100.0,
            20.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-midiout",
          "maxclass": "newobj",
          "text": "midiout",
          "numinlets": 1,
          "numoutlets": 0,
          "patching_rect": [
            30.0,
            80.0,
            52.0,
            20.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-title",
          "maxclass": "comment",
          "text": "Padlight",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 10.0,
          "patching_rect": [
            360.0,
            30.0,
            60.0,
            18.0
          ],
          "presentation": 1,
          "presentation_rect": [
            8.0,
            8.0,
            120.0,
            18.0
          ],
          "textcolor": [
            0.536,
            0.55,
            0.574,
            1.0
          ],
          "fontname": "Ableton Sans Medium"
        }
      },
      {
        "box": {
          "id": "obj-key",
          "maxclass": "comment",
          "text": "",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 24.0,
          "fontname": "Ableton Sans Bold",
          "ignoreclick": 1,
          "patching_rect": [
            160.0,
            190.0,
            180.0,
            51.0
          ],
          "presentation": 1,
          "presentation_rect": [
            8.0,
            56.0,
            240.0,
            36.0
          ],
          "textcolor": [
            0.205,
            0.867,
            0.899,
            1.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-status",
          "maxclass": "comment",
          "text": "Starting",
          "numinlets": 1,
          "numoutlets": 0,
          "fontsize": 12.0,
          "ignoreclick": 1,
          "patching_rect": [
            360.0,
            190.0,
            180.0,
            20.0
          ],
          "presentation": 1,
          "presentation_rect": [
            8.0,
            28.0,
            240.0,
            20.0
          ],
          "textcolor": [
            0.536,
            0.55,
            0.574,
            1.0
          ],
          "fontname": "Ableton Sans Medium"
        }
      },
      {
        "box": {
          "id": "obj-udpsend",
          "maxclass": "newobj",
          "text": "udpsend 127.0.0.1 17432",
          "numinlets": 1,
          "numoutlets": 0,
          "patching_rect": [
            30.0,
            190.0,
            140.0,
            20.0
          ]
        }
      }
    ],
    "lines": [
      {
        "patchline": {
          "source": [
            "obj-thisdevice",
            0
          ],
          "destination": [
            "obj-v8",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-v8",
            1
          ],
          "destination": [
            "obj-key",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-v8",
            2
          ],
          "destination": [
            "obj-status",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-midiin",
            0
          ],
          "destination": [
            "obj-midiout",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-v8",
            0
          ],
          "destination": [
            "obj-udpsend",
            0
          ]
        }
      }
    ]
  }
}
