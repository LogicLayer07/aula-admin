/**
 * Analytics Service
 * Handles all analytics and visitor tracking operations
 */

import { supabase } from "@/lib/supabase/client";
import { PageView, CreatePageViewInput, VisitorStats } from "@/lib/types/pageView";

/**
 * Record a page view
 * @param pageView - Page view data to record
 * @returns Promise with page view data or error
 */
export async function recordPageView(
  pageView: CreatePageViewInput
): Promise<{ data: PageView | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("page_views")
      .insert([pageView])
      .select()
      .single();

    if (error) {
      console.error("Error recording page view:", error);
      return { data: null, error };
    }

    return { data: data as PageView, error: null };
  } catch (error) {
    console.error("Error in recordPageView:", error);
    return { data: null, error };
  }
}

/**
 * Get total unique visitors count (based on unique device_id from visitors table)
 * @returns Promise with count or error
 */
export async function getTotalVisitorsCount(): Promise<{
  count: number | null;
  error: any;
}> {
  try {
    // Get count of unique visitors from the visitors table
    const { count, error } = await supabase
      .from("visitors")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Error getting total visitors count:", error);
      return { count: null, error };
    }

    return { count, error: null };
  } catch (error) {
    console.error("Error in getTotalVisitorsCount:", error);
    return { count: null, error };
  }
}

/**
 * Get total page views count
 * @returns Promise with count or error
 */
export async function getTotalPageViewsCount(): Promise<{
  count: number | null;
  error: any;
}> {
  try {
    const { count, error } = await supabase
      .from("page_views")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Error getting page views count:", error);
      return { count: null, error };
    }

    return { count, error: null };
  } catch (error) {
    console.error("Error in getTotalPageViewsCount:", error);
    return { count: null, error };
  }
}

/**
 * Get unique visitors count for a specific time period
 * @param startDate - Start date for the period
 * @param endDate - End date for the period (optional, defaults to now)
 * @returns Promise with count or error
 */
export async function getUniqueVisitorsInPeriod(
  startDate: Date,
  endDate: Date = new Date()
): Promise<{
  count: number | null;
  error: any;
}> {
  try {
    // Get count of visitors who visited during the specified period
    const { count, error } = await supabase
      .from("visitors")
      .select("*", { count: "exact", head: true })
      .gte("created_at", startDate.toISOString())
      .lte("created_at", endDate.toISOString());

    if (error) {
      console.error("Error getting unique visitors in period:", error);
      return { count: null, error };
    }

    return { count, error: null };
  } catch (error) {
    console.error("Error in getUniqueVisitorsInPeriod:", error);
    return { count: null, error };
  }
}

/**
 * Get comprehensive visitor statistics
 * @returns Promise with visitor stats or error
 */
export async function getVisitorStats(): Promise<{
  data: VisitorStats | null;
  error: any;
}> {
  try {
    // Get total visitors
    const { count: totalVisitors, error: totalError } = await getTotalVisitorsCount();
    if (totalError) throw totalError;

    // Get total page views
    const { count: totalPageViews, error: pageViewsError } = await getTotalPageViewsCount();
    if (pageViewsError) throw pageViewsError;

    // Get today's unique visitors
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { count: uniqueVisitorsToday, error: todayError } = await getUniqueVisitorsInPeriod(today);
    if (todayError) throw todayError;

    // Get this week's unique visitors
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const { count: uniqueVisitorsThisWeek, error: weekError } = await getUniqueVisitorsInPeriod(weekStart);
    if (weekError) throw weekError;

    // Get this month's unique visitors
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const { count: uniqueVisitorsThisMonth, error: monthError } = await getUniqueVisitorsInPeriod(monthStart);
    if (monthError) throw monthError;

    const stats: VisitorStats = {
      totalVisitors: totalVisitors || 0,
      totalPageViews: totalPageViews || 0,
      uniqueVisitorsToday: uniqueVisitorsToday || 0,
      uniqueVisitorsThisWeek: uniqueVisitorsThisWeek || 0,
      uniqueVisitorsThisMonth: uniqueVisitorsThisMonth || 0,
    };

    return { data: stats, error: null };
  } catch (error) {
    console.error("Error in getVisitorStats:", error);
    return { data: null, error };
  }
}

/**
 * Get page views for a specific page path
 * @param pagePath - The page path to filter by
 * @param limit - Maximum number of page views to fetch (default: 100)
 * @returns Promise with page views data or error
 */
export async function getPageViewsByPath(
  pagePath: string,
  limit: number = 100
): Promise<{ data: PageView[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("page_views")
      .select("*")
      .eq("page_path", pagePath)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error getting page views by path:", error);
      return { data: null, error };
    }

    return { data: data as PageView[], error: null };
  } catch (error) {
    console.error("Error in getPageViewsByPath:", error);
    return { data: null, error };
  }
}

/**
 * Get recent page views
 * @param limit - Maximum number of page views to fetch (default: 50)
 * @returns Promise with page views data or error
 */
export async function getRecentPageViews(
  limit: number = 50
): Promise<{ data: PageView[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("page_views")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error getting recent page views:", error);
      return { data: null, error };
    }

    return { data: data as PageView[], error: null };
  } catch (error) {
    console.error("Error in getRecentPageViews:", error);
    return { data: null, error };
  }
}

