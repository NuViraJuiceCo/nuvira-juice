// Keep only route addresses, in memory, for the current router session.
const visits = new Map();

export function rememberCustomerRoute(index, location, action) {
  if (!Number.isInteger(index)) return;
  if (action === 'PUSH') {
    for (const key of visits.keys()) if (key >= index) visits.delete(key);
  }
  visits.set(index, { path: location.pathname, url: location.pathname + location.search + location.hash });
}

export function customerBack(navigate, destination, matchDestination = false) {
  const index = window.history.state?.idx;
  let previous = index - 1;
  // Variant and filter changes can occupy several entries on the same screen.
  while (previous >= 0 && visits.get(previous)?.path === window.location.pathname) previous--;
  if (matchDestination) {
    while (visits.has(previous) && visits.get(previous).url !== destination) previous--;
  }
  const entry = visits.get(previous);
  if (previous >= 0 && (!matchDestination || entry?.url === destination)) {
    navigate(previous - index);
  } else {
    navigate(destination, { replace: true });
  }
}
