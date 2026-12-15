export interface BreadcrumbConfig {
  name: string;
  parent?: string;
}

export const breadcrumbConfig: Record<string, BreadcrumbConfig> = {
  "/": {
    name: "ホーム",
  },
  "/projects/": {
    name: "個人開発",
    parent: "/",
  },
  "/articles/": {
    name: "記事一覧",
    parent: "/",
  },
  "/slides/": {
    name: "スライド一覧",
    parent: "/",
  },
  "/hobbies/": {
    name: "趣味",
    parent: "/",
  },
  "/hobbies/splatoon/": {
    name: "Splatoon",
    parent: "/hobbies/",
  },
  "/hobbies/splatoon/gear/": {
    name: "ギアメモ",
    parent: "/hobbies/splatoon/",
  },
  "/hobbies/swimming/": {
    name: "水泳",
    parent: "/hobbies/",
  },
};

export const getDynamicBreadcrumbConfig = (
  pathname: string,
): BreadcrumbConfig | null => {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return breadcrumbConfig["/"];

  const exactMatch = breadcrumbConfig[pathname];
  if (exactMatch) return exactMatch;

  // 個人開発詳細ページ（/projects/id）の場合
  if (segments.length === 2 && segments[0] === "projects") {
    const projectId = segments[1];

    // 個人開発名を動的に取得
    const getProjectName = (id: string): string => {
      const projects = [
        { id: "nekometry", title: "Nekometry" },
        { id: "kurashilab", title: "Kurashi Lab" },
        { id: "matharium", title: "Matharium" },
        { id: "appricity", title: "Appricity" },
        {
          id: "personal-website",
          title: "個人ウェブサイト(ara-ta3.github.io)",
        },
      ];
      const project = projects.find((p) => p.id === id);
      return project ? project.title : "個人開発詳細";
    };

    return {
      name: getProjectName(projectId),
      parent: "/projects/",
    };
  }

  return null;
};
