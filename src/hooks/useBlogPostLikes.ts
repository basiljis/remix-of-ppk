import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getGuestRatingToken } from "@/lib/guestRatingToken";

/** Aggregated "helpful" votes per post slug. */
export function useBlogPostLikeStats() {
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await (supabase as any).rpc("get_blog_post_like_stats");
      const map: Record<string, number> = {};
      for (const row of (data ?? []) as { post_slug: string; likes: number }[]) {
        map[row.post_slug] = Number(row.likes) || 0;
      }
      setLikes(map);
      setLoading(false);
    })();
  }, []);

  return { likes, loading };
}

/** "Was this article helpful?" vote for a single post. */
export function useBlogPostRating(slug: string | undefined) {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    (async () => {
      setLoading(true);
      const { data } = await supabase.rpc("get_guest_blog_rating", { p_slug: slug, p_token: getGuestRatingToken() });
      const mine = data?.[0];
      if (!active) return;
      setCount(Number(mine?.total) || 0);
      setLiked(mine?.liked === true);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  const toggle = useCallback(async () => {
    if (!slug || saving) return;
    const next = !liked;
    setSaving(true);
    setLiked(next);
    setCount((c) => Math.max(0, c + (next ? 1 : -1)));
    const { data, error } = await supabase.rpc("set_guest_blog_rating", { p_slug: slug, p_token: getGuestRatingToken(), p_liked: next });
    if (error) {
      setLiked(!next);
      setCount((c) => Math.max(0, c + (next ? -1 : 1)));
    } else if (data?.[0]) {
      setCount(Number(data[0].total));
      setLiked(data[0].liked);
    }
    setSaving(false);
  }, [slug, liked, saving]);

  return { count, liked, loading, saving, toggle };
}
