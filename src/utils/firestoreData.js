export function removeUndefined(value) {
  if (Array.isArray(value)) {
    return value.map(removeUndefined).filter((item) => item !== undefined);
  }

  if (value && typeof value === 'object' && value.constructor === Object) {
    return Object.entries(value).reduce((clean, [key, item]) => {
      const next = removeUndefined(item);
      if (next !== undefined) clean[key] = next;
      return clean;
    }, {});
  }

  return value === undefined ? null : value;
}
