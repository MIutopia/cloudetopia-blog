export interface PostFrontmatter {
  title: string
  date: string
  description: string
  categories: string[]
  tags: string[]
}

export interface Post extends PostFrontmatter {
  slug: string
  content: string
}

export interface PostListItem extends PostFrontmatter {
  slug: string
  excerpt: string
}

export interface GroupedPosts {
  [year: string]: PostListItem[]
}
