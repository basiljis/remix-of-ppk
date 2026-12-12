ALTER TABLE public.blog_post_likes ADD COLUMN owner_token_hash text;
DROP POLICY IF EXISTS "Anyone can remove post likes" ON public.blog_post_likes;
DROP POLICY IF EXISTS "Anyone can add post likes" ON public.blog_post_likes;
DROP POLICY IF EXISTS "Anyone can view post likes" ON public.blog_post_likes;
REVOKE SELECT, INSERT, UPDATE, DELETE ON public.blog_post_likes FROM anon, authenticated;
GRANT ALL ON public.blog_post_likes TO service_role;
CREATE OR REPLACE FUNCTION public.get_guest_blog_rating(p_slug text,p_token text) RETURNS TABLE(total bigint,liked boolean) LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$ BEGIN
IF p_slug IS NULL OR length(p_slug) NOT BETWEEN 1 AND 200 OR p_token IS NULL OR p_token !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Некорректная оценка'; END IF;
RETURN QUERY SELECT count(*), coalesce(bool_or(owner_token_hash=encode(extensions.digest(p_token,'sha256'),'hex')),false) FROM public.blog_post_likes WHERE post_slug=p_slug;
END; $$;
REVOKE ALL ON FUNCTION public.get_guest_blog_rating(text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_guest_blog_rating(text,text) TO anon, authenticated, service_role;
CREATE OR REPLACE FUNCTION public.set_guest_blog_rating(p_slug text,p_token text,p_liked boolean) RETURNS TABLE(total bigint,liked boolean) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE v_hash text; BEGIN
IF p_slug IS NULL OR length(p_slug) NOT BETWEEN 1 AND 200 OR p_token IS NULL OR p_token !~ '^[a-f0-9]{64}$' OR p_liked IS NULL OR NOT EXISTS(SELECT 1 FROM public.blog_posts WHERE slug=p_slug AND published=true AND published_at <= now()) THEN RAISE EXCEPTION 'Некорректная оценка'; END IF;
v_hash := encode(extensions.digest(p_token,'sha256'),'hex');
IF p_liked THEN INSERT INTO public.blog_post_likes(post_slug,visitor_id,owner_token_hash) VALUES(p_slug,'key:'||v_hash,v_hash) ON CONFLICT(post_slug,visitor_id) DO NOTHING;
ELSE DELETE FROM public.blog_post_likes WHERE post_slug=p_slug AND owner_token_hash=v_hash; END IF;
RETURN QUERY SELECT * FROM public.get_guest_blog_rating(p_slug,p_token);
END; $$;
REVOKE ALL ON FUNCTION public.set_guest_blog_rating(text,text,boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.set_guest_blog_rating(text,text,boolean) TO anon, authenticated, service_role;
CREATE POLICY "Public can read CAPTCHA site key" ON public.system_settings FOR SELECT TO anon,authenticated USING (key='turnstile_site_key');