/** Crea un audio que no se descarga hasta que se reproduce */
export function createAudio(src: string, loop = false): HTMLAudioElement {
  const audio = new Audio();
  audio.preload = 'none';
  audio.loop = loop;
  audio.src = src;
  return audio;
}

/** El navegador puede bloquear el audio si el usuario aun no interactuo con la pagina */
export async function playAudio(audio: HTMLAudioElement, fromStart = false): Promise<boolean> {
  try {
    if (fromStart) audio.currentTime = 0;
    await audio.play();
    return true;
  } catch {
    return false;
  }
}
