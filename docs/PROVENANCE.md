# Canonical 2.18.48 source provenance

Original Android source: abdulrahmanalmikhlafi736-cmd/faceboost-review at `fe8a474b25414b38819b7cf927720899c8c89705`.
Applied overlay: this repository's `integrations/faceboost-2.18.48/apply.py` as preserved at `9e59aa6a6ca66fa66627892625511bda072aeb84`.
Previous verified APK build: https://github.com/abdulrahmanalmikhlafi736-cmd/goldbook/actions/runs/43101561476

Migration reconstructs that source once, then places the complete Android project in the repository root. 201 app/Gradle/build/signing paths compared byte-for-byte before migration. No runtime features changed. Gradlew executable bit set, README replaced, ignore rules extended, focused Node tests moved to tests/ and changed to read production assets directly (no duplicate asset copies). Historical overlays, unrelated root application, decompilation archives and obsolete workflows removed from the current tree only. Git history and existing releases untouched.

The original GPL license is retained. MIT-derived React extractor work from Bluemaster/Useful Scripts/Bengal DM existed in earlier overlays; inactive extractor assets were removed from the generated application in 2.18.45. Retain attribution notices in current source files and consult historical commits for provenance of older code.

No claim that historical Android fixtures all pass. Current release gates: focused download tests + assembleRelease. See README for known issues and memory-audit scope.
