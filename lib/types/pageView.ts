/**
 * PageView type definition
 * Represents a page view record in the database
 */
export interface PageView {
  id: string;
  session_id: string;
  page_path: string;
  referrer?: string | null;
  user_agent?: string | null;
  created_at: string;
}

/**
 * PageView creation input type
 * Used when creating a new page view record
 */
export interface CreatePageViewInput {
  session_id: string;
  page_path: string;
  referrer?: string | null;
  user_agent?: string | null;
}

/**
 * Visitor statistics type
 * Used for analytics and reporting
 */
export interface VisitorStats {
  totalVisitors: number;
  totalPageViews: number;
  uniqueVisitorsToday: number;
  uniqueVisitorsThisWeek: number;
  uniqueVisitorsThisMonth: number;
}

