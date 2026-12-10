CREATE TABLE public.contact_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL, email text NOT NULL, message text NOT NULL, status text NOT NULL DEFAULT 'new', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, UPDATE ON public.contact_requests TO authenticated;
GRANT ALL ON public.contact_requests TO service_role;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read contact requests" ON public.contact_requests FOR SELECT TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Admins update contact requests" ON public.contact_requests FOR UPDATE TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'))) WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE TRIGGER contact_requests_updated_at BEFORE UPDATE ON public.contact_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE OR REPLACE FUNCTION public.submit_contact_request(p_full_name text, p_email text, p_message text, p_consent boolean) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE v_id uuid; BEGIN
IF p_consent IS DISTINCT FROM true OR p_full_name IS NULL OR length(btrim(p_full_name)) NOT BETWEEN 2 AND 100 OR p_email IS NULL OR length(p_email)>255 OR p_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' OR p_message IS NULL OR length(btrim(p_message)) NOT BETWEEN 10 AND 2000 THEN RAISE EXCEPTION 'Проверьте имя, почту, текст обращения и согласие'; END IF;
INSERT INTO public.contact_requests(full_name,email,message) VALUES (btrim(p_full_name),lower(btrim(p_email)),btrim(p_message)) RETURNING id INTO v_id; RETURN v_id; END; $$;
REVOKE ALL ON FUNCTION public.submit_contact_request(text,text,text,boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_contact_request(text,text,text,boolean) TO anon, authenticated, service_role;
CREATE OR REPLACE FUNCTION public.create_registration_organization(p_name text,p_region_id text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ DECLARE v_id uuid; BEGIN
IF p_name IS NULL OR length(btrim(p_name)) NOT BETWEEN 3 AND 200 OR p_region_id IS NULL OR NOT EXISTS(SELECT 1 FROM public.regions WHERE id=p_region_id) THEN RAISE EXCEPTION 'Укажите название организации и регион'; END IF;
INSERT INTO public.organizations(name,region_id,is_manual,is_published,allow_employee_publishing,allow_employee_pricing,allow_parent_registration) VALUES(btrim(p_name),p_region_id,true,false,false,false,false) RETURNING id INTO v_id; RETURN v_id; END; $$;
REVOKE ALL ON FUNCTION public.create_registration_organization(text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_registration_organization(text,text) TO anon, authenticated, service_role;