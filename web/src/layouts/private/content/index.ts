export interface SidebarItemContent {
  key: string
  label: string
  path: string
  icon: string
  badge?: number
}

export interface SidebarContent {
  content: string
  items: SidebarItemContent[]
}
