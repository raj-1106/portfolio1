
export function initConsoleEasterEgg() {
  if (typeof window === 'undefined') return;

  const styles = 'color: #E8A33D; font-family: monospace; font-size: 12px;';
  console.log('%cLooking at the network tab already? Good instinct.', styles);
  console.log('%cThe RPC proxy lives at /api/rpc/[program]. Go easy on it, the cache is best-effort.', styles);
  console.log('%cFound a bug? Great, it was load-bearing. Tell me anyway.', styles);
  console.log('%cTry the Konami code. The admin key is, regrettably, a keyboard.', styles);
  console.log('%cHiring? rlathigra11@gmail.com. Gas paid: 0 ETH.', styles);
}
