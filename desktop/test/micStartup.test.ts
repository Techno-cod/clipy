import test from "node:test";
import assert from "node:assert/strict";
import {
  shouldPromptForMicrophone,
  optionsForRecording,
} from "../src/lib/micStartup.ts";
import type { AudioOptionsDto } from "../src/lib/bridge.ts";

test("does not prompt when microphone is intentionally off", () => {
  assert.equal(shouldPromptForMicrophone(false, 0, false), false);
});

test("prompts when microphone is enabled but no devices are available", () => {
  assert.equal(shouldPromptForMicrophone(true, 0, false), true);
});

test("does not prompt when another input device is available", () => {
  assert.equal(shouldPromptForMicrophone(true, 1, false), false);
});

test("does not prompt again after choosing to start without microphone", () => {
  assert.equal(shouldPromptForMicrophone(true, 0, true), false);
});

test("disables microphone for this recording without mutating saved settings", () => {
  const savedOptions = {
    includeMic: true,
    includeSystemAudio: true,
    micDeviceId: "preferred-device",
  } as AudioOptionsDto;

  const recordingOptions = optionsForRecording(savedOptions, true);

  assert.equal(recordingOptions.includeMic, false);
  assert.equal(recordingOptions.micDeviceId, null);
  assert.equal(savedOptions.includeMic, true);
  assert.equal(savedOptions.micDeviceId, "preferred-device");
});
