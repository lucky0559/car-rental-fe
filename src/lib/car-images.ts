const MAKE_IMAGES: Record<string, string> = {
  toyota:       'photo-1621007947382-bb3c3994e3fb',
  honda:        'photo-1619767886558-efdc259b6e09',
  ford:         'photo-1551830820-330a71b99659',
  bmw:          'photo-1555215695-3004980ad54e',
  mercedes:     'photo-1618843479313-40f8afb4b4d8',
  'mercedes-benz': 'photo-1618843479313-40f8afb4b4d8',
  volkswagen:   'photo-1541348263662-e068662d82af',
  vw:           'photo-1541348263662-e068662d82af',
  hyundai:      'photo-1607664405832-eb6b0c6b5f4e',
  nissan:       'photo-1609521263047-f8f205293f24',
  audi:         'photo-1606664515524-ed2f786a0bd6',
  kia:          'photo-1559416523-140ddc3d238c',
  mitsubishi:   'photo-1494976388531-d1058494cdd8',
  chevrolet:    'photo-1502877338535-766e1b0e1e17',
  jeep:         'photo-1506439773649-6e0eb8cfb237',
  mazda:        'photo-1617814076668-e33e3c4c4c54',
  subaru:       'photo-1549317661-cf369843efbc',
  lexus:        'photo-1503376780353-7e6692767b70',
};

const FALLBACKS = [
  'photo-1494976388531-d1058494cdd8',
  'photo-1549317661-cf369843efbc',
  'photo-1503376780353-7e6692767b70',
  'photo-1502877338535-766e1b0e1e17',
  'photo-1502161254066-6c74afbf07aa',
];

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

export function getCarImageUrl(make: string, model = ''): string {
  const key = make.toLowerCase().trim();
  const photoId =
    MAKE_IMAGES[key] ??
    FALLBACKS[Math.abs(hashCode(`${make}${model}`)) % FALLBACKS.length];
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
}
