// localStorage puede estar bloqueado (modo privado, cookies desactivadas).
export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
