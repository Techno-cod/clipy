import type { AudioOptionsDto } from "./bridge";

/**
 * Ask the user what to do only when microphone capture is enabled
 * but no input devices are currently available.
 *
 * A disconnected preferred device does not trigger a prompt if another
 * input device is available — the existing fallback handles that case.
 */
export function shouldPromptForMicrophone(
  includeMic: boolean,
  availableDeviceCount: number,
  startWithoutMic: boolean,
): boolean {
  return includeMic && availableDeviceCount === 0 && !startWithoutMic;
}

/**
 * Apply the user's one-recording choice without changing saved settings.
 */
export function optionsForRecording(
  options: AudioOptionsDto,
  startWithoutMic: boolean,
): AudioOptionsDto {
  if (!startWithoutMic) return options;

  return {
    ...options,
    includeMic: false,
    micDeviceId: null,
  };
}
