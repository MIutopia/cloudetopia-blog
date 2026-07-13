// ============ EXISTING: BLOG TYPES ============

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

// ============ NEW: MEMBER TYPES ============

export interface MemberFrontmatter {
  name: string
  role: string
  avatar: string
  github: string
  bio: string
  tags: string[]
  social?: {
    twitter?: string
    website?: string
    linkedin?: string
  }
}

export interface Member extends MemberFrontmatter {
  slug: string
  content: string
}

export interface GitHubUserStats {
  publicRepos: number
  followers: number
  following: number
  totalStars: number
  topLanguages: { language: string; percentage: number }[]
}

// ============ NEW: PROJECT TYPES ============

export interface ProjectFrontmatter {
  title: string
  description: string
  github: string
  demo?: string
  thumbnail?: string
  tags: string[]
  featured: boolean
  category: string
}

export interface Project extends ProjectFrontmatter {
  slug: string
  content: string
}

export interface GitHubRepoStats {
  stars: number
  forks: number
  openIssues: number
  language: string
  topics: string[]
  pushedAt: string
  license?: string
}

// ============ NEW: GALLERY TYPES ============

export interface GalleryItemFrontmatter {
  title: string
  description: string
  image: string
  tags: string[]
  category: string
  demo?: string
  date: string
  featured: boolean
}

export interface GalleryItem extends GalleryItemFrontmatter {
  slug: string
  content: string
}
