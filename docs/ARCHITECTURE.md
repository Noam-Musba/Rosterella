# Technical Architecture — v0.7
**תאריך:** 30.12.2026 | **סטטוס:** M0.0 בביצוע; תאימות Better Auth/Prisma טרם נבדקה

**שם הפרויקט:** Rosterella.

מסמך זה מתייחס למוצר Web אזרחי לשימושים משרדיים ואדמיניסטרטיביים לא מבצעיים בלבד, בהתאם ל-PRD v0.9. אין שימוש במידע צבאי אמיתי, נתוני יחידות, שיבוץ מבצעי או פיתוח מנגנונים המותאמים לפעילות מבצעית. דוגמאות ובדיקות עם מידע פיקטיבי בלבד. אין במסמך מפרט למנוע אופטימיזציה או שיבוץ אוטומטי.

## 1. מטרות טכנולוגיות
- Local development first; אין צורך בחשבון ענן או בהוצאה קבועה בזמן הפיתוח המקומי.
- פשטות ותחזוקתיות למפתח יחיד; מודולים ברורים, ללא microservices או Kubernetes מראש.
- עבודה מקבילית מבוקרת עם AI agents, CI, בדיקות, תיעוד וסקירה אנושית.
- הפרדה בין ממשק Web לבין ממשק API אזרחי; יכולת לבחון לקוח Native בעתיד (M3).
- פרטיות ואבטחת מידע, הרשאות בצד השרת, מידע פיקטיבי בפיתוח.

## 2. חלופות מבנה קוד
- Monorepo עם מספר חבילות: אושר, קוד משותף, PR אחד לשינוי רב-רכיבי, פחות תיאום גרסאות.
- Polyrepo: אפשרי בהמשך כשיש צורך אמיתי בבעלות, הרשאות, או מחזורי פריסה עצמאיים; תוספת CI ותיאום שינויים.
- Monorepo אינו מחייב פריסה אחת. אפשר להפריד build ו-deploy לפי אפליקציה.

מבנה רעיוני כללי:
```
apps/web/          # ממשק React
apps/api/          # API של אפליקציית משרד אזרחית
packages/contracts/ # חוזי API וטיפוסים משותפים שאינם תלויי UI
infra/             # תצורת פיתוח מקומית; ענן רק בהמשך
docs/              # PRD, ARCHITECTURE, DECISIONS, TESTING, ROADMAP
AGENTS.md          # הוראות עבודה לסוכנים
```
אפליקציית mobile עשויה להתווסף ב-M3; לא יוצרים אותה כעת. אין כאן התחייבות לשמות חבילות או למימוש.

## 3. Stack — החלטות ומועמדויות
| שכבה | הצעה | הערה |
|---|---|---|
| Web | React + TypeScript + Vite (אושר); React Router (אושר) | SPA רספונסיבי; אין צורך ראשוני ב-SSR |
| API | Node.js + Fastify (אושר); LTS ו-TypeScript אושרו | NestJS אפשרות חלופית; API נפרד מהממשק |
| API contract | REST/JSON + OpenAPI + Zod (אושר) | חוזים משותפים; @fastify/type-provider-zod מועמד, לבדוק תאימות גרסאות |
| Database | PostgreSQL (אושר) | בסיס רלציוני וטרנזקציות; מקומי תחילה |
| DB library | Prisma (אושר) | ניסיון קודם של המשתמש |
| Authentication | OIDC עם Google; Better Auth (אושר בכפוף לבדיקת תאימות) | בדיקת תאימות Fastify/Prisma, sessions, cookies ופרטיות לפני אימוץ; הרשאות עסקיות בצד השרת |
| Tests | Vitest (אושר), Playwright (אושר) | בדיקות הרשאות ו-UI |
| Package manager | pnpm Workspaces (אושר) | lockfile יחיד, גרסה מוצמדת ו-frozen install ב-CI |
| Local infra | Docker Compose לפי צורך (אושר) | לדחות פריסת ענן ו-Terraform |
| CI | GitHub Actions (אושר) | typecheck, lint, tests, build |
| UI | MUI Core (בחירת ברירת מחדל בהאצלה) + CSS Modules (אושר) | ללא רכיבי Premium; theme משותף, RTL ונגישות; Emotion כתלות של MUI |
| Client state | React useState/useReducer/useContext (ברירת מחדל) | לא להוסיף Redux/Zustand ללא צורך |
| Server state | TanStack Query (אושר) | רק עם חיבור API; React Router loaders/actions ו-SWR חלופות |
| i18n | i18next + react-i18next (אושר) | עברית ו-RTL; שפות נוספות בעתיד |
| License | MIT (אושר) | מאפשר שימוש מסחרי בידי אחרים; זכויות לגרסאות שכבר הופצו נשמרות לפי הרישיון |
| Mobile M3 | בחינת Expo/React Native | שיתוף חוזים ולוגיקה כללית, לא בהכרח UI |

## 4. פרטיות, הרשאות ואיכות
- שרת כמקור סמכות להרשאות; הפרדת סביבות עבודה, בדיקות גישה חיוביות ושליליות.
- לא לאסוף פרטי זיהוי או סיבות רגישות ללא צורך. סודות נשארים מחוץ לריפו, לוגים ו-prompts.
- טיפול כללי בהתנגשויות עריכה: אין דריסה שקטה; להעריך optimistic concurrency לפני מימוש.
- הפרדת סביבות מקומיות מבטא, גיבוי ושחזור לפני שימוש במידע אזרחי אמיתי. לא לספק לסוכנים גישה למידע אמיתי או לסודות production.
- לפני הפצה לבדוק פרטיות, תנאי שימוש, נגישות, ומדיניות שימור. Security Agent review אינו תחליף למבדק חדירה או ייעוץ מקצועי אם היקף/סיכון הפריסה מחייב אותם.

## 5. AI-assisted development
- Codex אושר ככלי ראשוני. Reviewer Agent נפרד מהכותב יבצע Code Review; Security Agent ייעודי יתמקד באבטחה. בעל הפרויקט בלבד מחליט על Merge.
- Agents עובדים על משימות מוגדרות ומבודדות (UI, API כללי, CI, בדיקות, תיעוד) ולא על מידע משתמשים אמיתי.
- Worktree/branch נפרדים לכל משימה; להימנע מעריכה במקביל של אותם קבצים. תיאום מראש כשמשנים חוזה משותף.
- AGENTS.md: היקף אזרחי בלבד, הוראות build/test, כללי סגנון ואבטחה, קריאת מסמכי הפרויקט, איסור הרחבת scope ללא אישור, דיווח על שינויי תיעוד.
- סוכן מחזיר diff או PR עם תוצאות בדיקות ומגבלות. אין Merge או Deploy עצמאי; בעל הפרויקט בוחן ומחליט.
- Security Agent בודק שינויים הקשורים ל-Authentication/Authorization, בידוד סביבות עבודה, מידע אישי, סשנים/cookies, ולידציה, קבצים, לוגים, תלות וסודות. שינוי אבטחה רגיש אינו מתקדם בלי סקירה זו. לפני בטא: מעבר אבטחה כולל לפי checklist ותיעוד פערים.
- אין צורך בשלב ראשון בכתיבת מערכת orchestration משלנו. אפשר להשתמש בכלי פיתוח תומכי worktrees, בכפוף לזמינות ותקציב.

## 6. GitHub ותיעוד
- Public repository קיים ורישיון MIT הוחל. קוד ציבורי אינו היתר לחשיפת מידע משתמשים, סודות או פרטי יחידות.
- ריפו GitHub ציבורי ו-ruleset פעיל קיימים. המשתמש הבהיר ב-30.12.2026 שסוכן סקירה עתידי יאשר או יבקש תיקונים; לאחר מכן הבעלים מחליט אם למזג, והוא יכול להשתמש ב-admin bypass. הכללים הפעילים דורשים כרגע אישור אחד וסקירת code owner; יש לאמת שמנגנון זה מתאים לזהות סוכן הסקירה ולבדיקות CI לפני סיום M0.0. ללא force-push או מחיקת main; אין merge או deploy אוטונומיים.
- שמירת Markdown ב-Git כנקודת ייחוס. כל החלטה משמעותית כוללת סטטוס (proposed/accepted/superseded), נימוק ושינוי מתועד. לעדכן במהלך שיחה או שינוי קוד כשיש גישה למסמכים; אין סנכרון רקע מובטח.

## 7. החלטות פתוחות
- TanStack Query, Better Auth ו-MIT אושרו. יש לבדוק תאימות גרסאות לפני התקנה (בפרט Better Auth, Fastify ו-Prisma); אין להסתמך על מצב תמיכה שנבדק בעבר ללא אימות מחדש. יתר בחירות ה-Stack הבסיסי אושרו או הוגדרו כברירת מחדל בהאצלה.
- גרסאות Node/pnpm ותלויות M0.0 מוצמדות; תאימות Better Auth/Prisma, ספריות טפסים ורכיבים ייעודיים, ספק מייל, ענן וכלי ניטור עדיין נדחו לשלב המתאים.
- אין בחירת ספק אירוח או תשתית ענן בשלב זה. בעת צורך בפריסה נשווה AWS, Google Cloud, Azure ושירותים מנוהלים קטנים לפי מחיר, גיבוי, תחזוקה ואבטחה; אין פריסה או משאבים שנרכשו.
- אין החלטה על Native stack סופי; בחינה ב-M3.
- Roadmap מתעד את אבני הדרך למעטפת האזרחית והלא-מבצעית; יש לבצע בדיקת Auth לפני שימוש אמיתי.
- תחום המוצר נשאר אזרחי ואדמיניסטרטיבי לא מבצעי; אישור אבטחת מידע אינו מרחיב את הייעוד לפעילות מבצעית.

## יומן גרסה v0.7
- 30.12.2026: עודכן מצב הריפו, הרישיון ותלויות M0.0. הובהר שסוכן סקירה עתידי מאשר או מבקש תיקונים, והבעלים מחליט על מיזוג ויכול להשתמש ב-admin bypass.

## מקורות לאימות
- GitHub private contributions: https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/manage-visibility-settings-for-private-contributions-and-achievements
- GitHub rulesets: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
- GitHub review restrictions: https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request
- Codex worktrees and workflow: https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
- React Router modes: https://reactrouter.com/start/modes
- Fastify validation: https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/
- Expo monorepos: https://docs.expo.dev/guides/monorepos/

- npm workspaces: https://docs.npmjs.com/cli/using-npm/workspaces/
- pnpm motivation: https://pnpm.io/motivation
- pnpm filtering: https://pnpm.io/filtering
- NestJS validation: https://docs.nestjs.com/techniques/validation
- GitHub rules: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets

## מקורות שנוספו ב-v0.3
- MUI RTL: https://mui.com/material-ui/customization/right-to-left/
- MUI installation: https://mui.com/material-ui/getting-started/installation/
- TanStack Query: https://tanstack.com/query/latest/docs/framework/react/overview
- SWR: https://swr.vercel.app/docs/mutation
- Fastify type providers: https://fastify.dev/docs/latest/Reference/Type-Providers/
- Better Auth / Fastify: https://better-auth.com/docs/integrations/fastify
- Better Auth / Prisma: https://better-auth.com/docs/adapters/prisma
- Better Auth / Google: https://better-auth.com/docs/authentication/google
- i18next / React: https://www.i18next.com/react
- MIT: https://choosealicense.com/licenses/mit/

## יומן גרסה v0.4
- 23.12.2026: המשתמש אישר TanStack Query, Better Auth בכפוף לתאימות, ו-MIT כולל שימוש מסחרי. אין שינוי בהיקף. טרם הוקם ריפו או הותקנו תלויות. נוצר ROADMAP v0.1 כהצעה לביצוע.

## יומן גרסה v0.5
- 30.12.2026: נוסף Security Agent ייעודי, תחומי אחריותו, שער סקירה לשינויים רגישים ובדיקת מוכנות לפני בטא. לא הוגדרו עדיין כלי אבטחה אוטומטיים או תהליך penetration test.

## יומן גרסה v0.6
- 30.12.2026: Rosterella נבחר כשם הפרויקט. יצירת remote GitHub עדיין ממתינה לחיבור חשבון; אין repo remote בפועל.
