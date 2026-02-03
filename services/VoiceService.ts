
export const speak = (text: string, volume: number = 0.8) => {
  if (!window.speechSynthesis) return;

  // Stop any current speaking
  window.speechSynthesis.cancel();

  const runSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    
    // Find a suitable voice (Turkish, Russian or Uzbek locale if available)
    const preferredVoice = voices.find(v => v.lang.includes('uz') || v.lang.includes('tr') || v.lang.includes('ru')) || voices[0];
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.rate = 0.8; // Slower for clarity
    utterance.pitch = 1.0;
    utterance.volume = volume;

    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = runSpeak;
  } else {
    runSpeak();
  }
};
