import { supabase } from "@/lib/supabase/client";
import { User } from "@/lib/types/user";

/**
 * Users Service
 * Handles all database operations related to users
 */

/**
 * Fetch user data by user ID
 * @param userId - User ID
 * @returns Promise with user data or null
 */
export async function fetchUserById(
  userId: string
): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching user data:", error);
      return null;
    }

    return data as User;
  } catch (error) {
    console.error("Error in fetchUserById:", error);
    return null;
  }
}

/**
 * Create a new user record in the users table
 * @param user - User data to insert
 * @returns Promise with created user data or error
 */
export async function createUser(user: {
  id: string;
  email: string;
  full_name?: string;
}): Promise<{ data: User | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          id: user.id,
          email: user.email,
          full_name: user.full_name || "",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error creating user record:", error);
      return { data: null, error };
    }

    return { data: data as User, error: null };
  } catch (error) {
    console.error("Error in createUser:", error);
    return { data: null, error };
  }
}

/**
 * Update user data
 * @param userId - User ID
 * @param updates - Partial user data to update
 * @returns Promise with updated user data or error
 */
export async function updateUser(
  userId: string,
  updates: Partial<Omit<User, "id" | "created_at">>
): Promise<{ data: User | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("users")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", userId)
      .select()
      .single();

    if (error) {
      console.error("Error updating user:", error);
      return { data: null, error };
    }

    return { data: data as User, error: null };
  } catch (error) {
    console.error("Error in updateUser:", error);
    return { data: null, error };
  }
}

/**
 * Delete a user
 * @param userId - User ID
 * @returns Promise with success status or error
 */
export async function deleteUser(
  userId: string
): Promise<{ success: boolean; error: any }> {
  try {
    const { error } = await supabase.from("users").delete().eq("id", userId);

    if (error) {
      console.error("Error deleting user:", error);
      return { success: false, error };
    }

    return { success: true, error: null };
  } catch (error) {
    console.error("Error in deleteUser:", error);
    return { success: false, error };
  }
}

/**
 * Fetch all users
 * @param limit - Maximum number of users to fetch (default: 100)
 * @returns Promise with users data or error
 */
export async function fetchAllUsers(
  limit: number = 100
): Promise<{ data: User[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error fetching users:", error);
      return { data: null, error };
    }

    return { data: data as User[], error: null };
  } catch (error) {
    console.error("Error in fetchAllUsers:", error);
    return { data: null, error };
  }
}

/**
 * Search users by email or name
 * @param searchTerm - Search term
 * @param limit - Maximum number of results (default: 50)
 * @returns Promise with users data or error
 */
export async function searchUsers(
  searchTerm: string,
  limit: number = 50
): Promise<{ data: User[] | null; error: any }> {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .or(`email.ilike.%${searchTerm}%,full_name.ilike.%${searchTerm}%`)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error searching users:", error);
      return { data: null, error };
    }

    return { data: data as User[], error: null };
  } catch (error) {
    console.error("Error in searchUsers:", error);
    return { data: null, error };
  }
}

