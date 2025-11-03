import { supabase } from "@/lib/supabase/client";
import { Building } from "@/lib/types/building";

/**
 * Buildings Service
 * Handles all database operations related to buildings
 */

/**
 * Fetch all buildings from the database
 * @param limit - Maximum number of buildings to fetch (default: 50)
 * @param orderBy - Field to order by (default: 'created_at')
 * @param ascending - Sort order (default: false for descending)
 * @returns Promise with buildings data or error
 */
export async function fetchBuildings(
  limit: number = 50,
  orderBy: keyof Building = "created_at",
  ascending: boolean = false
): Promise<{ data: Building[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("buildings")
      .select("*")
      .order(orderBy, { ascending })
      .limit(limit);

    if (error) {
      console.error("Error fetching buildings:", error);
      return { data: null, error };
    }

    return { data: data as Building[], error: null };
  } catch (error) {
    console.error("Error in fetchBuildings:", error);
    return { data: null, error };
  }
}

/**
 * Fetch a single building by ID
 * @param id - Building ID
 * @returns Promise with building data or error
 */
export async function fetchBuildingById(
  id: string
): Promise<{ data: Building | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("buildings")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error("Error fetching building:", error);
      return { data: null, error };
    }

    return { data: data as Building, error: null };
  } catch (error) {
    console.error("Error in fetchBuildingById:", error);
    return { data: null, error };
  }
}

/**
 * Create a new building
 * @param building - Building data to insert
 * @returns Promise with created building data or error
 */
export async function createBuilding(
  building: Omit<Building, "id" | "created_at" | "updated_at">
): Promise<{ data: Building | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("buildings")
      .insert([building])
      .select()
      .single();

    if (error) {
      console.error("Error creating building:", error);
      return { data: null, error };
    }

    return { data: data as Building, error: null };
  } catch (error) {
    console.error("Error in createBuilding:", error);
    return { data: null, error };
  }
}

/**
 * Update an existing building
 * @param id - Building ID
 * @param updates - Partial building data to update
 * @returns Promise with updated building data or error
 */
export async function updateBuilding(
  id: string,
  updates: Partial<Omit<Building, "id" | "created_at">>
): Promise<{ data: Building | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("buildings")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Error updating building:", error);
      return { data: null, error };
    }

    return { data: data as Building, error: null };
  } catch (error) {
    console.error("Error in updateBuilding:", error);
    return { data: null, error };
  }
}

/**
 * Delete a building
 * @param id - Building ID
 * @returns Promise with success status or error
 */
export async function deleteBuilding(
  id: string
): Promise<{ success: boolean; error: any }> {
  try {
    const { error } = await supabase.from("buildings").delete().eq("id", id);

    if (error) {
      console.error("Error deleting building:", error);
      return { success: false, error };
    }

    return { success: true, error: null };
  } catch (error) {
    console.error("Error in deleteBuilding:", error);
    return { success: false, error };
  }
}

/**
 * Search buildings by name or address
 * @param searchTerm - Search term
 * @param limit - Maximum number of results (default: 50)
 * @returns Promise with buildings data or error
 */
export async function searchBuildings(
  searchTerm: string,
  limit: number = 50
): Promise<{ data: Building[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("buildings")
      .select("*")
      .or(`name.ilike.%${searchTerm}%,address.ilike.%${searchTerm}%`)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error searching buildings:", error);
      return { data: null, error };
    }

    return { data: data as Building[], error: null };
  } catch (error) {
    console.error("Error in searchBuildings:", error);
    return { data: null, error };
  }
}

/**
 * Get total count of buildings
 * @returns Promise with count or error
 */
export async function getBuildingsCount(): Promise<{
  count: number | null;
  error: any;
}> {
  try {
    const { count, error } = await supabase
      .from("buildings")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Error getting buildings count:", error);
      return { count: null, error };
    }

    return { count, error: null };
  } catch (error) {
    console.error("Error in getBuildingsCount:", error);
    return { count: null, error };
  }
}

