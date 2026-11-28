import { z } from "zod";

export const SKILL_CATEGORIES = {
  PROMPT: "프롬프트",
  CLAUDE_SKILL: "Claude 스킬",
  AGENT: "에이전트",
  WORKFLOW: "워크플로우",
  TOOL: "AI 툴",
} as const;
export type SkillCategory = keyof typeof SKILL_CATEGORIES;

export const DRIVE_FOLDERS = ["일반", "강의자료", "과제", "프로젝트", "참고문서"] as const;

/** http/https 주소만 허용 (javascript: 같은 스킴 차단) */
const httpUrl = (msg = "http:// 또는 https://로 시작하는 주소를 입력하세요. 예: https://example.com") =>
  z
    .string()
    .trim()
    .max(500)
    .url(msg)
    .refine((v) => /^https?:\/\//i.test(v), msg);

export const loginSchema = z.object({
  login: z.string().trim().min(1, "아이디나 이메일을 입력하세요."),
  password: z.string().min(1, "비밀번호를 입력하세요."),
});

export const emailSchema = z.object({
  email: z.string().trim().toLowerCase().email("이메일 형식이 올바르지 않아요. 예: you@example.com"),
});

/** 기본학교 기수 선택지 (새 기수가 생기면 숫자만 늘리면 된다) */
export const COHORTS = [1, 2, 3, 4, 5, 6, 7] as const;

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z][a-z0-9_]{3,19}$/, "아이디는 영문 소문자로 시작하고, 영문·숫자·밑줄(_)로 4~20자여야 해요.");

export const signupSchema = z
  .object({
    username: usernameSchema,
    password: z
      .string()
      .min(8, "비밀번호는 8자 이상이어야 해요. 영문과 숫자를 섞어 주세요.")
      .regex(/[A-Za-z]/, "비밀번호에 영문을 1자 이상 넣어 주세요.")
      .regex(/[0-9]/, "비밀번호에 숫자를 1자 이상 넣어 주세요."),
    passwordConfirm: z.string(),
    name: z.string().trim().min(2, "이름은 2자 이상 입력하세요.").max(20, "이름은 20자 이하로 입력하세요."),
    email: z.string().trim().toLowerCase().email("이메일 형식이 올바르지 않아요. 예: you@example.com"),
    emailToken: z.string().min(1, "이메일 인증을 먼저 마쳐 주세요."),
    cohort: z.coerce
      .number({ invalid_type_error: "기본학교 기수를 선택해 주세요." })
      .int()
      .refine((n) => (COHORTS as readonly number[]).includes(n), "기본학교 기수를 선택해 주세요."),
  })
  .refine((v) => v.password === v.passwordConfirm, {
    path: ["passwordConfirm"],
    message: "위에 입력한 비밀번호와 같지 않아요. 다시 확인해 주세요.",
  });

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(20),
  bio: z.string().trim().max(200).optional().or(z.literal("")),
  github: z
    .string()
    .trim()
    .max(39)
    .regex(/^[A-Za-z0-9-]*$/, "GitHub 아이디만 입력하세요.")
    .optional()
    .or(z.literal("")),
});

export const skillSchema = z.object({
  title: z.string().trim().min(2, "제목을 2자 이상 입력하세요.").max(80, "제목은 80자 이하로 줄여 주세요."),
  summary: z.string().trim().min(5, "한 줄 설명을 5자 이상 입력하세요.").max(160, "한 줄 설명은 160자 이하로 줄여 주세요."),
  category: z.enum(Object.keys(SKILL_CATEGORIES) as [SkillCategory, ...SkillCategory[]]),
  tags: z.string().trim().max(100).default(""),
  content: z.string().trim().min(10, "프롬프트나 사용법을 10자 이상 적어 주세요.").max(20000),
  sourceUrl: httpUrl().optional().or(z.literal("")),
});

export const siteSchema = z.object({
  title: z.string().trim().min(2, "홈페이지 이름을 2자 이상 입력하세요.").max(60, "이름은 60자 이하로 줄여 주세요."),
  url: httpUrl(),
  summary: z.string().trim().min(5, "한 줄 소개를 5자 이상 입력하세요.").max(120, "한 줄 소개는 120자 이하로 줄여 주세요."),
  description: z.string().trim().min(10, "자세한 소개를 10자 이상 적어 주세요.").max(5000),
  techStack: z.string().trim().max(120).default(""),
  repoUrl: httpUrl().optional().or(z.literal("")),
});

export const commentSchema = z.object({
  body: z.string().trim().min(1).max(1000),
});
