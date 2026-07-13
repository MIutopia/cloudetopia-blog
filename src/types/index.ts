/** 博客文章元数据 */
export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  categories: string[];
  description: string;
  author: string;
}

/** 博客文章完整数据 */
export interface Post {
  meta: PostMeta;
  content: string;
}

/** 标签/分类聚合 */
export interface TagCount {
  name: string;
  count: number;
}
