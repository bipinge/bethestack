import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

/**
 * Server-verified admin check.
 * The session is validated by the auth server and the admin role is resolved
 * by a server-side security definer function — never by a client-side flag.
 */
export function useAdminAuth() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;

    const check = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        if (active) {
          setIsAdmin(false);
          setLoading(false);
        }
        return;
      }
      const { data, error } = await supabase.rpc("is_admin");
      if (active) {
        setIsAdmin(!error && data === true);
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
