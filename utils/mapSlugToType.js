// utils/mapSlugToType.js
export function mapSlugToType(slug) {
  const map = {
    gemfol: "gem",
    pujafol: "puja",
    rudrafol: "rudra",
    lalkitab: "lal",
    kp: "kp",
  };

  return map[slug];
}
