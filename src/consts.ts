import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Yeohyun Yoon",
  EMAIL: "dbsdugus00@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Blog home",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "개발 이외에도 다양한 주제의 글을 작성합니다.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "지금까지 다닌 회사와 경력 입니다.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "회사 프로젝트 외에 개인 프로젝트 및 사이드 프로젝트 입니다.",
};

export const SOCIALS: Socials = [
  {
    NAME: "twitter-x",
    HREF: "https://x.com/yunyeohyeo20085",
  },
  {
    NAME: "github",
    HREF: "https://github.com/yh0x",
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/yoon-yeohyun-835780136",
  },
];
