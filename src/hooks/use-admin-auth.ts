import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

/**
 * Server-verified admin check.
 * The role is read from the user_roles table, which is protected by row-level
 * security so a user can only ever see their own roles — never a client flag.
 */
export async function checkIsAdmin(): Promise<boolean> {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return false;

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userData.user.id)
    .eq("role", "admin")
    .maybeSingle();

  return !error && !!data;
}

export function useAdminAuth() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;

    const check = async () => {
      const result = await checkIsAdmin();
      if (active) {
        setIsAdmin(result);
        setLoading(false);
      }
    };


    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      setLoading(true);
      void check();
    });

    void check();

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return { loading, isAdmin };
}

export function useRequireAdmin() {
  const { loading, isAdmin } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate("/admin/login", { replace: true });
  }, [loading, isAdmin, navigate]);

  return { loading, isAdmin };
}

export async function adminSignOut() {
  await supabase.auth.signOut();
}
