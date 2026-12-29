// 课时包：一个学生自己买，或几个兄弟姐妹共用一个包。
// 每人只记自己已上的节数（lessonsDone）；共用时 sharedLessons 记其他人各用了多少，
// 由保存脚本 / 老师后台在保存时同步，页面只负责读。

export function sharedUsed(s) {
  return (s.sharedLessons || []).reduce((t, x) => t + (typeof x.done === "number" ? x.done : 0), 0);
}

// 剩余节数，可能为负（超出课时包）。没有设置课时包时返回 null。
export function lessonsLeft(s) {
  if (typeof s.lessonsTotal !== "number" || typeof s.lessonsDone !== "number") return null;
  return s.lessonsTotal - s.lessonsDone - sharedUsed(s);
}

// 名字去掉姓（两个字以上的中文名），用于“佳妍 62 + 舒妍 1”这类紧凑显示。
export function givenName(name) {
  const n = String(name || "");
  return /^[\u4e00-\u9fff]{3,4}$/.test(n) ? n.slice(1) : n;
}

// 把 a 的已上节数和课时包总数写进 b 的 sharedLessons（b 共用 a 的课时包）。返回 b 是否有变化。
export function syncSharedInto(b, aCode, a) {
  const before = JSON.stringify(b.student);
  const list = (b.student.sharedLessons ||= []);
  let entry = list.find((x) => x.code === aCode);
  if (!entry) list.push((entry = { code: aCode }));
  entry.name = a.student.name;
  entry.done = a.student.lessonsDone ?? 0;
  if (typeof a.student.lessonsTotal === "number") b.student.lessonsTotal = a.student.lessonsTotal;
  return JSON.stringify(b.student) !== before;
}
