import { supabase } from "@/lib/supabase/client";
import { Session } from "@supabase/supabase-js";

/**
 * Authentication Service
 * Handles all authentication operations with Supabase Auth
 */

/**
 * Sign in with email and password
 * @param email - User email
 * @param password - User password
 * @returns Promise with session data or error
 */
export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ session: Session | null; userId: string | null; error: any }> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { session: null, userId: null, error };
    }

    return {
      session: data.session,
      userId: data.session?.user?.id || null,
      error: null,
    };
  } catch (error) {
    console.error("Error in signInWithEmail:", error);
    return { session: null, userId: null, error };
  }
}

/**
 * Sign up with email and password
 * @param email - User email
 * @param password - User password
 * @returns Promise with user data or error
 */
export async function signUpWithEmail(
  email: string,
  password: string
): Promise<{ session: Session | null; userId: string | null; error: any }> {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return { session: null, userId: null, error };
    }

    return {
      session: data.session,
      userId: data.user?.id || null,
      error: null,
    };
  } catch (error) {
    console.error("Error in signUpWithEmail:", error);
    return { session: null, userId: null, error };
  }
}

/**
 * Sign out the current user
 * @returns Promise with error if any
 */
export async function signOut(): Promise<{ error: any }> {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return { error };
    }

    return { error: null };
  } catch (error) {
    console.error("Error in signOut:", error);
    return { error };
  }
}

/**
 * Get the current session
 * @returns Promise with session data or error
 */
export async function getCurrentSession(): Promise<{
  session: Session | null;
  error: any;
}> {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      return { session: null, error };
    }

    return { session, error: null };
  } catch (error) {
    console.error("Error in getCurrentSession:", error);
    return { session: null, error };
  }
}

/**
 * Listen for auth state changes
 * @param callback - Callback function to execute on auth state change
 * @returns Unsubscribe function
 */
export function onAuthStateChange(
  callback: (event: string, session: Session | null) => void
) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  return () => subscription.unsubscribe();
}

/**
 * Reset password for email
 * @param email - User email
 * @returns Promise with error if any
 */
export async function resetPassword(email: string): Promise<{ error: any }> {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      return { error };
    }

    return { error: null };
  } catch (error) {
    console.error("Error in resetPassword:", error);
    return { error };
  }
}

/**
 * Update user password
 * @param newPassword - New password
 * @returns Promise with error if any
 */
export async function updatePassword(
  newPassword: string
): Promise<{ error: any }> {
  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      return { error };
    }

    return { error: null };
  } catch (error) {
    console.error("Error in updatePassword:", error);
    return { error };
  }
}

