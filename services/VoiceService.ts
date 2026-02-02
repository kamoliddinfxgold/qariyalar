
export const speak = (text: string, volume: number = 0.8) => {
  if (!window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Try to find a nice warm voice (default to local if needed)
  const voices = window.speechSynthesis.getVoices();
  // Filter for more human-like voices or specific locale if supported
  const preferredVoice = voices.find(v => v.lang.includes('uz') || v.lang.includes('tr') || v.name.includes('Google'));
  
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.rate = 0.85; // Slightly slower for better clarity for elderly
  utterance.pitch = 1.0;
  utterance.volume = volume;

  window.speechSynthesis.speak(utterance);
};
