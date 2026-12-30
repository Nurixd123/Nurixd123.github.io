Speech model for the optional Quran recitation check in the Mizwala app (Hifz area). The app downloads it on request; recognition then runs on the phone only.

- Model: **quran-asr-small** by Abdou, MIT licence (see LICENSE.txt), unchanged `model.int8.onnx` from https://huggingface.co/Abdou/quran-asr-small
- Split into 4 parts, join with `cat quran-asr-small-1.part* > model.int8.onnx`, sha256 `88f9df290d57b8890275d79187b77515aeeb12626a42bc76cbd0f8bfcaff00f0`
- The training recordings (EveryAyah, tarteel-ai/tlog, Iqra'Eval) keep their own terms, see the model page.
