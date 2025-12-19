export function debounce(fn: (value: string) => void, delay = 300) {
  let timeout: ReturnType<typeof setTimeout>;

  return (value: string) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(value), delay);
  };
}
