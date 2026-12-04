import { Education } from "./schema";

/** Newest first. */
export const education = Education.array().parse([
  {
    qualification: "BS Information Technology, major in Mobile and Web Applications",
    school: "National University Manila",
    start: "2023-04",
    end: "2025-06",
    honours: "Dean's Lister",
  },
  {
    qualification: "Diploma in Information and Communications Technology",
    school: "Polytechnic University of the Philippines",
    start: "2019-06",
    end: "2022-10",
    honours: "President's Lister and Dean's Lister",
  },
]);
